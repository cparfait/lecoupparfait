#!/usr/bin/env bash
#
# Recopie la base PostgreSQL 17 dans une base PostgreSQL 18.
#
#   ./scripts/convertir-postgres.sh
#
# À lancer une fois, après `git pull`. Le relancer ensuite ne fait rien.
#
# ── Ce qui protège les données ───────────────────────────────────────────────
#
# L'ancien volume n'est ni converti ni effacé : la nouvelle base est écrite
# dans un autre. Tant que la recopie n'a pas été relue et comptée table par
# table, l'ancienne base reste celle qui sert, et le moindre échec la remet en
# route avec le site. Un export complet est aussi gardé dans `backups/`, sous un
# nom que le ménage des quinze jours ne touche pas.
#
# ── Pourquoi le site est coupé ───────────────────────────────────────────────
#
# Un coup joué pendant la recopie serait écrit dans l'ancienne base et perdu
# dans la nouvelle. On arrête donc tout ce qui écrit avant de copier.
#
# Toutes les commandes Docker lisent `/dev/null` : lancées au milieu d'un bloc
# collé dans un terminal, elles avaleraient sinon les lignes suivantes.
#
set -euo pipefail
cd "$(dirname "$0")/.."

NOUVELLE_IMAGE=postgres:18-alpine
ANCIENNE_IMAGE=postgres:17-alpine
A=coupparfait-conversion-ancienne
N=coupparfait-conversion-nouvelle

titre() { printf '\n\033[1m%s\033[0m\n' "$1"; }
stop() {
  printf '\n\033[1;31m✗ %s\033[0m\n' "$1" >&2
  exit 1
}
dc() { docker compose "$@" </dev/null; }

# Deux conversions à la fois ouvriraient deux serveurs sur les mêmes fichiers.
exec 9<"$0"
flock -n 9 || stop "Une conversion est déjà en cours."

grep -q "image: $NOUVELLE_IMAGE" docker-compose.yml ||
  stop "docker-compose.yml ne demande pas $NOUVELLE_IMAGE. Lancer d'abord : git pull --ff-only"

PROJET="$(dc config --format json | sed -n 's/^  "name": "\(.*\)",\{0,1\}$/\1/p' | head -1)"
[[ -n "$PROJET" ]] || stop "Nom du projet Compose introuvable."
ANCIEN_VOLUME="${PROJET}_db-data"
NOUVEAU_VOLUME="${PROJET}_db-data-18"
RESEAU="${PROJET}_internal"

titre "1/6  Vérifications"

docker volume inspect "$ANCIEN_VOLUME" >/dev/null 2>&1 ||
  stop "Volume $ANCIEN_VOLUME introuvable : rien à convertir ici."
docker pull -q "$NOUVELLE_IMAGE" </dev/null >/dev/null
docker image inspect "$ANCIENNE_IMAGE" >/dev/null 2>&1 || docker pull -q "$ANCIENNE_IMAGE" </dev/null >/dev/null

# Regarde dans un volume sans rien y écrire.
dans() { docker run --rm -v "$1:/v:ro" --entrypoint sh "$NOUVELLE_IMAGE" -c "$2" </dev/null; }

# Le témoin porte l'empreinte de l'ancienne base au moment de la copie.
TEMOIN=""
if docker volume inspect "$NOUVEAU_VOLUME" >/dev/null 2>&1; then
  TEMOIN="$(dans "$NOUVEAU_VOLUME" 'cat /v/.conversion-terminee 2>/dev/null || true')"
fi
if [[ -n "$TEMOIN" ]]; then
  if [[ "$TEMOIN" == "$(dans "$ANCIEN_VOLUME" 'sha256sum </v/global/pg_control')" ]]; then
    echo "     La base est déjà convertie. Rien à faire."
    exit 0
  fi
  # Les deux contiennent des écritures que l'autre n'a pas : choisir laquelle
  # jeter revient à l'administrateur.
  stop "L'ancienne base a resservi depuis la conversion : les deux ont divergé.
  Rien n'a été touché. Voir docs/deploiement.md, « Revenir à la 17 »."
fi

VERSION="$(dans "$ANCIEN_VOLUME" 'cat /v/PG_VERSION 2>/dev/null || true')"
[[ "$VERSION" == 17 ]] || stop "L'ancienne base est au format « ${VERSION:-vide} », pas 17. Rien n'a été touché."

# La copie et l'export tiennent ensemble dans deux fois la taille d'origine.
read -r PRIS LIBRE < <(dans "$ANCIEN_VOLUME" 'echo "$(du -sk /v | cut -f1) $(df -Pk /v | awk "NR==2{print \$4}")"')
echo "     base : $((PRIS / 1024)) Mo, disque libre : $((LIBRE / 1024)) Mo"
((LIBRE > PRIS * 2)) || stop "Pas assez de place : il faut $((PRIS * 2 / 1024)) Mo libres. Rien n'a été touché."

ANCIEN_CONTENEUR="$(dc ps -aq db | head -1)"
A_RELANCER="$(dc ps -q web server backup | tr '\n' ' ')"

# ── En cas d'échec, tout revient comme avant ─────────────────────────────────
BASCULE=0
nettoyer() {
  local code=$?
  trap - EXIT
  docker rm -f "$N" "$A" >/dev/null 2>&1 || true
  if [[ $code -ne 0 && $BASCULE -eq 0 ]]; then
    echo "  Retour à l'ancienne base…" >&2
    [[ -z "$ANCIEN_CONTENEUR" ]] || docker start "$ANCIEN_CONTENEUR" >/dev/null || true
    # shellcheck disable=SC2086
    [[ -z "$A_RELANCER" ]] || docker start $A_RELANCER >/dev/null || true
    echo "  L'ancienne base sert de nouveau. Aucune donnée n'a été modifiée." >&2
  elif [[ $code -ne 0 ]]; then
    echo "  La base est convertie, mais un service n'a pas redémarré." >&2
    echo "  Voir :  docker compose ps    puis    docker compose logs --tail 50 db" >&2
  fi
  exit "$code"
}
trap nettoyer EXIT
trap 'exit 130' INT TERM HUP

titre "2/6  Arrêt du site"
docker rm -f "$N" "$A" >/dev/null 2>&1 || true
dc stop web server backup db

# Une base est prête quand elle répond par le réseau : pendant sa mise en place,
# l'image n'écoute que sur sa prise locale.
attendre() {
  local i
  for ((i = 0; i < 90; i++)); do
    # shellcheck disable=SC2016
    docker exec "$1" sh -c 'pg_isready -q -h 127.0.0.1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' </dev/null 2>/dev/null && return 0
    [[ "$(docker inspect -f '{{.State.Running}}' "$1" 2>/dev/null)" == true ]] || break
    sleep 1
  done
  docker logs --tail 20 "$1" >&2 || true
  stop "La base « $1 » n'a pas démarré."
}

titre "3/6  Export de l'ancienne base"
# Les réglages (utilisateur, base) viennent de Compose, jamais d'une copie ici.
dc run -d --no-deps --name "$N" -e CONVERSION_EN_COURS=1 --entrypoint sh db -c 'sleep infinity' >/dev/null
UTILISATEUR="$(docker exec "$N" printenv POSTGRES_USER </dev/null)"
BASE="$(docker exec "$N" printenv POSTGRES_DB </dev/null)"
# Une recopie interrompue laisse un volume à moitié rempli, qui n'a jamais servi
# puisqu'il n'a pas de témoin : on repart de zéro.
docker exec "$N" sh -c 'test -e /var/lib/postgresql/.conversion-terminee || rm -rf /var/lib/postgresql/18' </dev/null
docker rm -f "$N" >/dev/null

docker run -d --name "$A" --network "$RESEAU" -e POSTGRES_USER="$UTILISATEUR" -e POSTGRES_DB="$BASE" \
  -v "$ANCIEN_VOLUME:/var/lib/postgresql/data" "$ANCIENNE_IMAGE" </dev/null >/dev/null
attendre "$A"

EXPORT="avant-postgres-18-$(date +%Y%m%d-%H%M%S).dump"
# Le service `backup` a déjà ce qu'il faut : le dossier, le mot de passe et les
# outils de la version 18, qui savent lire une base 17.
outil() { dc run --rm -T --no-deps --entrypoint sh backup -c "$1"; }
outil "pg_dump -h $A -U '$UTILISATEUR' -d '$BASE' -Fc -f /backups/$EXPORT && pg_restore -f /dev/null /backups/$EXPORT"
echo "     ✓ export relu : backups/$EXPORT"

titre "4/6  Recopie dans PostgreSQL 18"
dc run -d --no-deps --name "$N" -e CONVERSION_EN_COURS=1 db >/dev/null
attendre "$N"
outil "pg_restore -h $N -U '$UTILISATEUR' -d '$BASE' --exit-on-error -j 2 /backups/$EXPORT"
docker exec "$N" vacuumdb -q -U "$UTILISATEUR" -d "$BASE" --analyze </dev/null

titre "5/6  Comparaison"
# Le nombre exact de lignes de chaque table, puis la position des compteurs.
COMPTE="select format('%I.%I', n.nspname, c.relname) || ' ' ||
  case c.relkind when 'S' then coalesce(pg_sequence_last_value(c.oid)::text, '-')
  else (xpath('/row/n/text()', query_to_xml(format('select count(*) as n from %I.%I', n.nspname, c.relname), false, true, '')))[1]::text end
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
  where c.relkind in ('r', 'S') and n.nspname not in ('pg_catalog', 'information_schema') and n.nspname not like 'pg_toast%'
  order by 1"
compter() { docker exec "$1" psql -X -U "$UTILISATEUR" -d "$BASE" -v ON_ERROR_STOP=1 -tAc "$COMPTE" </dev/null; }
AVANT="$(compter "$A")"
APRES="$(compter "$N")"
[[ -n "$AVANT" ]] || stop "L'ancienne base ne contient aucune table."
if [[ "$AVANT" != "$APRES" ]]; then
  diff <(echo "$AVANT") <(echo "$APRES") >&2 || true
  stop "Les deux bases ne contiennent pas la même chose."
fi
echo "     ✓ $(wc -l <<<"$AVANT") tables et compteurs identiques"

titre "6/6  Bascule"
# L'ancienne s'arrête d'abord : son empreinte n'est définitive qu'ensuite.
docker stop -t 60 "$A" >/dev/null
docker exec "$N" sh -c 'sha256sum </ancienne-base/global/pg_control >/var/lib/postgresql/.conversion-terminee' </dev/null
docker stop -t 60 "$N" >/dev/null
docker rm "$N" "$A" >/dev/null
BASCULE=1
dc up -d --no-deps --wait --wait-timeout 120 db
# shellcheck disable=SC2086
[[ -z "$A_RELANCER" ]] || docker start $A_RELANCER >/dev/null
dc up -d --no-deps backup

printf '\n\033[1m✓ La base tourne sous %s\033[0m\n' "$(dc exec -T db postgres --version)"
echo "  L'ancienne base est intacte dans le volume $ANCIEN_VOLUME."
echo "  Finir la mise à jour :  ./scripts/deployer.sh --sans-git"
