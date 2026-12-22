'use client'

/**
 * Poser une question sur la position affichée.
 *
 * Le geste inverse du mode commenté : là où celui-ci pousse une explication
 * après chaque coup, celui-ci attend qu'on demande. Les deux sont utiles à des
 * moments différents — on subit le premier quand on sait déjà, on réclame le
 * second quand on bloque.
 *
 * La réponse s'affiche **sous** l'explication écrite, jamais à sa place, et
 * elle est signée du nom du modèle. Ce qui vient du moteur est vérifié ; ce qui
 * vient du modèle ne l'est pas, et l'utilisateur doit pouvoir faire la
 * différence d'un coup d'œil.
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { Send, Sparkles, Volume2 } from 'lucide-react'
import { Button, Spinner } from '@/components/ui/index.tsx'
import { usePreferences } from '@/lib/store/preferences.ts'
import { useAssistant } from '@/lib/ia/useAssistant.ts'
import { speak } from '@/lib/speech.ts'
import type { AIMessage } from '@/lib/ia/types.ts'
import { renderBold } from '@/lib/gras.tsx'
import { useT } from '@/lib/i18n/index.tsx'

/** Un échange, tel qu'on le retrouve en revenant sur la même position. */
interface Fil {
  messages: AIMessage[]
  reponse: string
  coupee: boolean
}

/**
 * Les échanges de la session, par bloc de faits.
 *
 * Passer au coup suivant puis revenir effaçait la réponse, et la redemander se
 * paie une seconde fois. En mémoire seulement : rien n'est écrit sur l'appareil.
 */
const fils = new Map<string, Fil>()
const FILS_MAX = 40

function garder(contexte: string, fil: Fil): void {
  fils.delete(contexte)
  fils.set(contexte, fil)
  const plusAncien = fils.keys().next().value
  if (fils.size > FILS_MAX && plusAncien !== undefined) fils.delete(plusAncien)
}

/**
 * Le peu de Markdown que les modèles écrivent malgré la consigne.
 *
 * Les titres deviennent du gras, que `renderBold` sait rendre, et les puces en
 * astérisque des tirets — sans quoi l'une d'elles ouvrirait un gras.
 */
const enTexte = (reponse: string) =>
  reponse
    .replace(/^#{1,6}\s+(?:\*\*)?(.+?)(?:\*\*)?\s*$/gm, '**$1**')
    .replace(/^(\s*)[*+-]\s+/gm, '$1– ')

export function QuestionLibre({
  /** Bloc de faits sur la position — voir `lib/ia/contexte.ts`. */
  contexte,
  /** Question envoyée par le bouton « Approfondir ». */
  questionParDefaut,
  /** Suggestions cliquables, adaptées à la situation. */
  suggestions = [],
  libelle,
  maxTokens,
  lectureAuto = true,
  className = 'mt-3 border-t border-line pt-3',
}: {
  contexte: string
  questionParDefaut: string
  suggestions?: string[]
  /** Texte du premier bouton. Par défaut « Approfondir ». */
  libelle?: string
  /** Plafond de la première réponse, quand elle doit être longue. */
  maxTokens?: number
  /** Faux pour une réponse trop longue à écouter sans l'avoir demandé. */
  lectureAuto?: boolean
  className?: string
}) {
  const t = useT()
  const assistant = useAssistant()
  const voiceEnabled = usePreferences((state) => state.voiceEnabled)
  // Le modèle répond dans la langue de l'interface : voir `lib/ia/coach.ts`.
  const locale = usePreferences((state) => state.locale)

  const [question, setQuestion] = useState('')
  const [reponse, setReponse] = useState('')
  const [coupee, setCoupee] = useState(false)
  const [erreur, setErreur] = useState<string | null>(null)
  const [encours, setEncours] = useState(false)

  // L'échange complet, pour que « et pourquoi pas … ? » ait un sens. Le
  // contexte n'est joint qu'au premier message : le renvoyer à chaque tour
  // multiplierait le coût sans rien apporter, le modèle l'a déjà lu.
  const historique = useRef<AIMessage[]>([])

  // Changer de coup ouvre une nouvelle conversation. Sans cela, le contexte
  // n'étant joint qu'au premier message, le modèle continuerait à répondre sur
  // la position précédente — avec l'aplomb de qui croit parler de la bonne.
  //
  // `affiche` dit quel échange occupe l'écran : une réponse demandée sur le coup
  // d'avant continue d'arriver, et s'écrivait sous le nouveau.
  const affiche = useRef<string | null>(null)
  useEffect(() => {
    const fil = fils.get(contexte)
    affiche.current = contexte
    historique.current = fil ? [...fil.messages] : []
    setReponse(fil?.reponse ?? '')
    setCoupee(fil?.coupee ?? false)
    setErreur(null)
    setQuestion('')
    setEncours(false)
    return () => {
      affiche.current = null
    }
  }, [contexte])

  const envoyer = useCallback(
    async (texte: string) => {
      const propre = texte.trim()
      if (!propre || encours) return

      setEncours(true)
      setErreur(null)
      setReponse('')
      setCoupee(false)
      setQuestion('')

      const messages = historique.current
      const visible = () => historique.current === messages && affiche.current === contexte
      const premier = messages.length === 0
      const contenu = premier ? `${propre}\n\n--- Analyse de la position ---\n${contexte}` : propre
      messages.push({ role: 'user', content: contenu })

      try {
        const complete = await assistant.demander({
          historique: messages,
          onFragment: (fragment) => {
            if (visible()) setReponse((actuel) => actuel + fragment)
          },
          maxTokens: premier ? maxTokens : undefined,
        })
        messages.push({ role: 'assistant', content: complete.texte })
        garder(contexte, { messages, reponse: complete.texte, coupee: complete.coupee })
        if (!visible()) return
        setReponse(complete.texte)
        setCoupee(complete.coupee)
        if (voiceEnabled && lectureAuto)
          speak(enTexte(complete.texte).replaceAll('**', ''), { langue: locale })
      } catch (echec) {
        // On retire la question restée sans réponse : la laisser fausserait le
        // fil de la conversation au prochain essai.
        messages.pop()
        if (!visible()) return
        setReponse('')
        setErreur(echec instanceof Error ? echec.message : t('rest.requestFailed'))
      } finally {
        if (visible()) setEncours(false)
      }
    },
    [assistant, contexte, encours, voiceEnabled, lectureAuto, maxTokens, locale, t],
  )

  if (!assistant.disponible) return null

  return (
    <div className={className}>
      {!reponse && !encours && (
        <Button
          size="sm"
          variant="secondary"
          fullWidth
          icon={<Sparkles size={14} aria-hidden />}
          onClick={() => void envoyer(questionParDefaut)}
        >
          {libelle ?? t('bits.goDeeper')}
        </Button>
      )}

      {(reponse || encours) && (
        <div className="rounded-[var(--radius-sm)] border border-line bg-surface p-3">
          <div className="mb-1.5 flex items-center gap-1.5 text-[12px] font-semibold text-faint">
            <Sparkles size={11} aria-hidden />
            {assistant.nomFournisseur ?? t('common.assistant')}
            {encours && <Spinner size={11} />}
            {!encours && reponse && voiceEnabled && (
              <button
                type="button"
                onClick={() => speak(enTexte(reponse).replaceAll('**', ''), { langue: locale })}
                aria-label={t('rest.replayAnswer')}
                className="ms-auto text-muted transition-colors hover:text-ink"
              >
                <Volume2 size={12} aria-hidden />
              </button>
            )}
          </div>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted">
            {reponse ? renderBold(enTexte(reponse)) : '…'}
          </p>
          {coupee && <p className="mt-2 text-xs text-faint">{t('ia.cutShort')}</p>}
        </div>
      )}

      {erreur && <p className="mt-2 text-xs text-[var(--q-blunder)]">{erreur}</p>}

      {suggestions.length > 0 && !encours && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {suggestions.map((texte) => (
            <button
              key={texte}
              type="button"
              onClick={() => void envoyer(texte)}
              className="rounded-full border border-line bg-surface px-2.5 py-1 text-[12px] text-muted transition-colors hover:bg-surface-hover hover:text-ink"
            >
              {texte}
            </button>
          ))}
        </div>
      )}

      <form
        className="mt-2 flex gap-1.5"
        onSubmit={(event) => {
          event.preventDefault()
          void envoyer(question)
        }}
      >
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder={t('rest.askPlaceholder')}
          aria-label={t('rest.askAboutPosition')}
          className="h-9 min-w-0 flex-1 rounded-[var(--radius-sm)] border border-line bg-surface px-3 text-sm placeholder:text-faint focus:border-accent focus:outline-none"
        />
        <Button
          type="submit"
          size="sm"
          variant="ghost"
          disabled={!question.trim() || encours}
          aria-label={t('bits.send')}
          icon={<Send size={14} aria-hidden />}
        />
      </form>
    </div>
  )
}
