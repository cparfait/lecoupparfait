import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { nomDuMateriel } from '../src/lib/game/materiel.ts'

const t = (cle: string) => cle.replace('board.piece', '')
const { families } = JSON.parse(
  readFileSync(new URL('../public/data/endgames.json', import.meta.url), 'utf8'),
) as { families: { groups: { name: string; nameFr: string; positions: { fen: string }[] }[] }[] }

test('le matériel se lit comme un inventaire', () => {
  const groupe = { name: 'Rook Two Pawns vs Rook', nameFr: 'tour deux pions contre tour' }
  assert.equal(nomDuMateriel(t, 'ru', groupe), 'Rook + Pawn ×2 – Rook')
  assert.equal(nomDuMateriel(t, 'fr', groupe), groupe.nameFr)
})

test('aucune finale ne perd une pièce de son nom', () => {
  const connus = /^(one|two|three|four|five|and|vs)$/i
  for (const groupe of families.flatMap((famille) => famille.groups)) {
    const attendu = groupe.name.split(/\s+/).filter((mot) => !connus.test(mot)).length
    const rendu = nomDuMateriel(t, 'de', groupe).split(/ [+–] /)
    assert.equal(rendu.length, attendu, groupe.name)
    assert.ok(rendu.every(Boolean), groupe.name)
  }
})
