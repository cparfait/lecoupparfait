'use client'

/**
 * Trousse d'interface.
 *
 * Un petit nombre de composants sans dépendance externe, tous branchés sur les
 * variables de thème. Chaque thème les recolore sans qu'aucun d'eux ne
 * connaisse une seule couleur littérale.
 */

import { forwardRef, useState } from 'react'
import type {
  ButtonHTMLAttributes,
  CSSProperties,
  InputHTMLAttributes,
  ReactNode,
  Ref,
} from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'
import { ChevronLeft } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useT } from '@/lib/i18n/index.tsx'
import { Volets } from '@/components/layout/Volets.tsx'
import { ecranDuVolet, ongletDe, ONGLETS } from '@/lib/navigation.ts'

// ─────────────────────────────────────────────────────────────────────────────
//  Bouton
// ─────────────────────────────────────────────────────────────────────────────

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'
type ButtonSize = 'sm' | 'md' | 'lg'

/**
 * Le bouton principal est en dégradé, pas en aplat.
 *
 * Un aplat de couleur unie reste plat quelle que soit la couleur : c'est un
 * rectangle teinté. Deux teintes proches — l'accent et sa variante claire —
 * suffisent à lui donner du relief, et la lueur qui s'intensifie au survol
 * fait le reste. C'est le seul élément de l'interface qui a le droit de
 * briller ; s'ils brillent tous, plus rien ne se distingue.
 */
const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bouton-lumineux',
  // Le trait, parce qu'en clair la surface a presque la couleur de la page.
  secondary: 'border border-line-strong bg-surface-strong text-ink hover:bg-surface-hover',
  outline: 'border-2 border-ink text-ink hover:bg-surface-hover',
  ghost: 'text-muted hover:text-ink hover:bg-surface-hover',
  // `--danger-strong` et non `--q-blunder` : le rouge du barème est fait pour
  // une pastille, et l'encre blanche n'y tenait que 3,8:1 sur le thème sombre.
  danger:
    'bg-[var(--danger-strong)] text-[var(--on-danger)] hover:brightness-110 active:brightness-95',
}

/**
 * Trente-deux pixels à la souris, quarante-quatre au doigt.
 *
 * Le petit bouton garde son dessin sur un écran d'ordinateur ; au pointeur
 * grossier, il prend la hauteur minimale en deçà de laquelle on rate un bouton
 * une fois sur cinq. `min-h` plutôt que `h` : la hauteur fixe reste, et la
 * mise en page ne bouge pas quand la contrainte ne s'applique pas.
 */
/*
 * Des angles nets, ceux des cartes : une seule forme dans toute l'application.
 */
const SIZES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3.5 text-[14px] gap-1.5 rounded-[var(--radius-sm)] pointer-coarse:min-h-11',
  md: 'h-10 px-5 text-sm gap-2 rounded-[var(--radius-sm)] pointer-coarse:min-h-11',
  lg: 'h-13 px-7 text-[16px] gap-2.5 rounded-[var(--radius)]',
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  icon?: ReactNode
  fullWidth?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'secondary',
    size = 'md',
    loading,
    icon,
    fullWidth,
    className,
    children,
    disabled,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={clsx(
        'inline-flex select-none items-center justify-center whitespace-nowrap font-semibold tracking-[-0.01em]',
        'transition-all duration-150 active:scale-[.985]',
        'disabled:pointer-events-none disabled:opacity-45',
        VARIANTS[variant],
        SIZES[size],
        fullWidth && 'w-full',
        className,
      )}
      {...rest}
    >
      {loading ? <Spinner size={size === 'lg' ? 18 : 14} /> : icon}
      {children}
    </button>
  )
})

/**
 * Les classes d'un bouton, pour ce qui ne peut être ni `Button` ni `ButtonLink`.
 *
 * Un lien vers une route du serveur qui redirige ailleurs — la connexion avec
 * Google, par exemple — doit être une balise `<a>` ordinaire : `Link` tenterait
 * d'abord une navigation interne, suivrait la redirection en arrière-plan et
 * n'atterrirait qu'au second essai. Il garde ainsi l'apparence exacte des
 * autres boutons, sans en recopier la recette.
 */
export function classesBouton(
  variant: ButtonVariant = 'secondary',
  size: ButtonSize = 'md',
  options: { fullWidth?: boolean; className?: string } = {},
): string {
  return clsx(
    'inline-flex select-none items-center justify-center whitespace-nowrap font-semibold tracking-[-0.01em]',
    'transition-all duration-150 active:scale-[.985]',
    VARIANTS[variant],
    SIZES[size],
    options.fullWidth && 'w-full',
    options.className,
  )
}

/** Même apparence que {@link Button}, mais c'est un lien. */
export function ButtonLink({
  href,
  variant = 'secondary',
  size = 'md',
  icon,
  fullWidth,
  className,
  children,
  ...rest
}: {
  href: string
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
  fullWidth?: boolean
  className?: string
  children: ReactNode
} & Omit<React.ComponentProps<typeof Link>, 'href' | 'className'>) {
  return (
    <Link href={href} className={classesBouton(variant, size, { fullWidth, className })} {...rest}>
      {icon}
      {children}
    </Link>
  )
}

export function Spinner({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={clsx('animate-spin', className)}
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" opacity="0.22" />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
//  Conteneurs
// ─────────────────────────────────────────────────────────────────────────────

export function Card({
  children,
  className,
  glow: _glow,
  as: Tag = 'div',
  id,
  ref,
  style,
}: {
  children: ReactNode
  className?: string
  /** Des variables de thème posées sur la carte — une teinte d'état, le plus souvent. */
  style?: CSSProperties
  /** Ancre, pour ce qu'un lien doit pouvoir viser depuis une autre page. */
  id?: string
  /**
   * Sans effet, conservé pour ne pas casser les appels.
   *
   * Ajoutait un contour dégradé violet→menthe. Retiré : une carte se
   * distingue par son fond et son ombre, et la couleur est réservée à
   * l'action et aux rubriques.
   */
  glow?: boolean
  as?: 'div' | 'section' | 'article' | 'aside'
  /**
   * Accès à l'élément, pour ce qui a besoin de le mesurer ou d'y aller.
   *
   * Le tchat d'une partie s'ouvre par un bouton posé sous l'échiquier alors
   * que le panneau vit tout en bas de la colonne : il faut pouvoir le faire
   * défiler jusque sous les yeux. React 19 passe `ref` comme une propriété
   * ordinaire, aucun `forwardRef` n'est nécessaire.
   */
  ref?: Ref<HTMLElement>
}) {
  return (
    <Tag id={id} ref={ref as never} className={clsx('glass', className)} style={style}>
      {children}
    </Tag>
  )
}

/**
 * Le titre d'une page.
 *
 * Deux cas, et la page n'a pas à savoir lequel est le sien. Sur un volet
 * (`lib/navigation.ts`), le titre est celui de l'écran et les volets viennent
 * dessous : on change de volet sans avoir l'impression de changer de page, et
 * la phrase d'introduction s'efface — le nom du volet la remplace. Ailleurs,
 * un lien de retour, le titre, et la phrase.
 */
export function TitreDePage({
  children,
  intro,
  action,
  retour,
}: {
  children: ReactNode
  /** Une phrase sous le titre, qui dit ce qu'on fait ici. */
  intro?: ReactNode
  /** Une commande à droite du titre : un bouton, un lien. */
  action?: ReactNode
  /** La page parente, quand ce n'est pas l'onglet ouvert. */
  retour?: { href: string; label: string }
}) {
  const t = useT()
  const pathname = usePathname()
  const ecran = ecranDuVolet(pathname)

  if (ecran) {
    return (
      // Téléphone couché : titre et volets sur une ligne, la hauteur va au plateau.
      <header className="mb-5 md:mb-7 paysage:mb-2 paysage:flex paysage:items-center paysage:gap-6">
        <div className="mb-1 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 paysage:mb-0 paysage:shrink-0">
          <h1 className="titre-affiche text-[2rem] sm:text-[2.4rem] paysage:text-[1.4rem]">
            {t(ecran.labelKey)}
            <span className="sr-only"> : {children}</span>
          </h1>
          {action && <div className="shrink-0">{action}</div>}
        </div>
        <Volets className="paysage:min-w-0 paysage:flex-1" />
      </header>
    )
  }

  const onglet = ONGLETS.find((entree) => entree.href === ongletDe(pathname))
  const parent =
    retour ??
    (onglet && onglet.href !== pathname
      ? { href: onglet.href, label: t(onglet.labelKey) }
      : undefined)
  return (
    <header className="mb-5 md:mb-6">
      {parent && (
        <Link
          href={parent.href}
          // Une cible de 44 px de haut, rattrapée par une marge négative.
          className="-my-1.5 inline-flex min-h-11 items-center gap-1 text-[14px] font-semibold text-muted hover:text-ink hover:underline print:hidden"
        >
          <ChevronLeft size={16} className="shrink-0 rtl:-scale-x-100" aria-hidden />
          {parent.label}
        </Link>
      )}
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
        <h1 className="titre-affiche text-[2rem] sm:text-[2.4rem]">{children}</h1>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {intro && <Intro>{intro}</Intro>}
    </header>
  )
}

/** Au-delà, une phrase d'introduction dépasse deux lignes au téléphone. */
const INTRO_LONGUE = 110

/** La phrase sous le titre : deux lignes au téléphone, le reste à la demande. */
function Intro({ children }: { children: ReactNode }) {
  const t = useT()
  const [ouvert, setOuvert] = useState(false)
  const repliee = typeof children === 'string' && children.length > INTRO_LONGUE && !ouvert

  return (
    <div className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
      <p className={clsx(repliee && 'max-md:line-clamp-2')}>{children}</p>
      {repliee && (
        <button
          type="button"
          onClick={() => setOuvert(true)}
          // La cible fait 44 px, la ligne reste une ligne de texte.
          className="-my-2.5 inline-flex min-h-11 items-center text-[13px] font-semibold text-[var(--accent-text)] md:hidden"
        >
          {t('common.readMore')}
        </button>
      )}
    </div>
  )
}

/**
 * Le titre d'une section dans une page.
 *
 * Une icône dans la teinte de la rubrique quand il y en a une — c'est le seul
 * endroit où une section porte sa couleur —, un titre, une note, une commande.
 */
export function TitreDeSection({
  children,
  icon: Icon,
  teinte,
  hint,
  action,
}: {
  children: ReactNode
  icon?: LucideIcon
  teinte?: string
  hint?: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-2.5">
        {Icon && (
          <span
            className="grid h-9 w-9 shrink-0 place-items-center rounded-[12px] bg-surface-strong"
            style={
              teinte
                ? {
                    background: `color-mix(in oklab, ${teinte} 14%, transparent)`,
                    color: teinte,
                  }
                : { color: 'var(--text-muted)' }
            }
            aria-hidden
          >
            <Icon size={16} />
          </span>
        )}
        <div className="min-w-0">
          <h2 className="font-display text-[1.35rem] font-bold tracking-tight">{children}</h2>
          {hint && <p className="mt-0.5 text-xs text-muted">{hint}</p>}
        </div>
      </div>
      {action}
    </div>
  )
}

/** Ancien nom de `TitreDeSection`, conservé pour les pages qui l'appellent. */
export function SectionTitle(props: { children: ReactNode; hint?: ReactNode; action?: ReactNode }) {
  return <TitreDeSection {...props} />
}

export type TonChip = 'neutral' | 'accent' | 'success' | 'warning' | 'danger'

const TONS_CHIP: Record<TonChip, string> = {
  neutral: 'bg-surface text-muted border-line',
  accent:
    'bg-[color-mix(in_oklab,var(--accent)_18%,transparent)] text-accent border-[color-mix(in_oklab,var(--accent)_35%,transparent)]',
  success:
    'bg-[color-mix(in_oklab,var(--q-best)_16%,transparent)] text-[var(--q-best)] border-[color-mix(in_oklab,var(--q-best)_32%,transparent)]',
  // Le texte prend la variante lisible du jaune : sur le thème clair,
  // `--q-inaccuracy` ne fait que 3,4:1 sur son propre fond teinté.
  warning:
    'bg-[color-mix(in_oklab,var(--q-inaccuracy)_16%,transparent)] text-[var(--q-inaccuracy-text)] border-[color-mix(in_oklab,var(--q-inaccuracy)_32%,transparent)]',
  danger:
    'bg-[color-mix(in_oklab,var(--q-blunder)_16%,transparent)] text-[var(--q-blunder)] border-[color-mix(in_oklab,var(--q-blunder)_32%,transparent)]',
}

/**
 * L'habillage d'une pastille, sans la pastille.
 *
 * Exporté pour ce qui doit *être* une pastille sans passer par `Chip` : la
 * pastille des points de carrière ouvre un panneau, donc son bouton est celui
 * de `Menu`. Recopier les classes à la main, c'est se garantir qu'un jour l'une
 * des deux aura la bonne bordure et l'autre l'ancienne.
 */
export function classesChip(tone: TonChip = 'neutral', className?: string): string {
  return clsx(
    'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5',
    'text-[12px] font-semibold',
    TONS_CHIP[tone],
    className,
  )
}

/** Étiquette compacte, pour les codes ECO, les cadences, les thèmes. */
export function Chip({
  children,
  tone = 'neutral',
  className,
  style,
  onClick,
  active,
  title,
}: {
  children: ReactNode
  tone?: TonChip
  className?: string
  /**
   * Teinte imposée, hors des cinq tons prévus.
   *
   * Sert quand la couleur ne vient pas du barème mais d'ailleurs — les
   * étiquettes « joué » et « meilleur » de la liste des alternatives reprennent
   * celle de leur flèche sur l'échiquier, qui est définie dans `boardKit`.
   */
  style?: CSSProperties
  onClick?: () => void
  active?: boolean
  /** Infobulle : sert notamment à afficher la définition d'un motif tactique. */
  title?: string
}) {
  const Tag = onClick ? 'button' : 'span'
  return (
    <Tag
      onClick={onClick}
      title={title}
      style={style}
      className={classesChip(
        tone,
        clsx(
          onClick && 'cursor-pointer transition-colors hover:brightness-125',
          active && 'ring-1 ring-accent',
          className,
        ),
      )}
    >
      {children}
    </Tag>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
//  Contrôles de formulaire
// ─────────────────────────────────────────────────────────────────────────────

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & { label?: string; hint?: string; error?: string }
>(function Input({ label, hint, error, className, id, ...rest }, ref) {
  const inputId = id ?? rest.name
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        className={clsx(
          'h-11 w-full rounded-[var(--radius-sm)] border bg-surface px-4 text-sm shadow-[inset_0_1px_2px_rgb(0_0_0/.12)]',
          'placeholder:text-faint transition-[border-color,box-shadow] duration-150',
          'focus:border-accent focus:outline-none focus:ring-[3px] focus:ring-[color-mix(in_oklab,var(--accent)_28%,transparent)]',
          error ? 'border-[var(--q-blunder)]' : 'border-line',
          className,
        )}
        {...rest}
      />
      {error ? (
        <p id={`${inputId}-error`} className="mt-1.5 text-xs text-[var(--q-blunder)]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="mt-1.5 text-xs text-faint">
          {hint}
        </p>
      ) : null}
    </div>
  )
})

export function Toggle({
  checked,
  onChange,
  label,
  description,
  disabled,
}: {
  checked: boolean
  onChange: (value: boolean) => void
  label: string
  description?: string
  disabled?: boolean
}) {
  return (
    <label
      className={clsx(
        'flex cursor-pointer items-center justify-between gap-4 py-2',
        disabled && 'cursor-not-allowed opacity-50',
      )}
    >
      <span className="min-w-0">
        <span className="block text-sm font-medium">{label}</span>
        {description && <span className="mt-0.5 block text-xs text-muted">{description}</span>}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={clsx(
          'relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200',
          checked
            ? 'bg-accent shadow-[inset_0_1px_2px_rgb(0_0_0/.25),0_0_14px_-3px_var(--accent)]'
            : 'bg-surface-strong border border-line-strong shadow-[inset_0_1px_2px_rgb(0_0_0/.2)]',
        )}
      >
        <span
          className={clsx(
            // `left-0` est indispensable : sans origine explicite, la pastille
            // part de sa position statique, et les boutons sont centrés par
            // défaut. Elle se retrouvait alors décalée de la moitié du rail et
            // débordait à droite.
            'absolute left-0 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-150',
            checked ? 'translate-x-[22px]' : 'translate-x-0.5',
          )}
        />
      </button>
    </label>
  )
}

export function Slider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  format,
}: {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  label: string
  format?: (value: number) => string
}) {
  return (
    <div className="py-2">
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-xs tabular-nums text-muted">{format ? format(value) : value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-surface-strong accent-[var(--accent)]"
        style={{
          background: `linear-gradient(to right, var(--accent) ${((value - min) / (max - min)) * 100}%, var(--surface-strong) ${((value - min) / (max - min)) * 100}%)`,
        }}
      />
    </div>
  )
}

/** Groupe de boutons exclusifs — plus rapide qu'un menu déroulant. */
export function SegmentedControl<T extends string>({
  value,
  onChange,
  options,
  label,
  size = 'md',
}: {
  value: T
  onChange: (value: T) => void
  options: Array<{ value: T; label: ReactNode; title?: string }>
  label?: string
  size?: 'sm' | 'md'
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      // Les libellés ne se plient pas : quand ils ne tiennent pas, la rangée
      // défile dans son cadre au lieu d'en sortir et d'élargir la page.
      className="sans-barre inline-flex w-full gap-0.5 overflow-x-auto rounded-full border border-line bg-surface p-1 shadow-[inset_0_1px_2px_rgb(0_0_0/.12)]"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={value === option.value}
          title={option.title}
          onClick={() => onChange(option.value)}
          className={clsx(
            // Jamais de retour à la ligne : « 🎲 Hasard » se coupait après le
            // dé sur téléphone, et le segment prenait deux lignes de haut. Le
            // texte y est un peu plus grand et les trois cases plus étroites,
            // d'où la marge réduite sous `sm`.
            'flex-1 whitespace-nowrap rounded-full font-medium transition-all',
            // Quarante-quatre points au doigt, quelle que soit la taille : un
            // segment de 26 px de haut se rate une fois sur cinq au pouce.
            'pointer-coarse:min-h-11',
            size === 'sm' ? 'px-1.5 py-1 text-xs sm:px-2' : 'px-2 py-1.5 text-sm sm:px-3',
            value === option.value
              ? 'bg-surface-strong text-ink shadow-[var(--shadow-sm),inset_0_1px_0_var(--inner-edge)] ring-1 ring-line-strong'
              : 'text-muted hover:bg-surface-hover hover:text-ink',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
//  États
// ─────────────────────────────────────────────────────────────────────────────

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
      {icon && <div className="text-faint">{icon}</div>}
      <div>
        <p className="font-medium">{title}</p>
        {description && <p className="mx-auto mt-1 max-w-sm text-sm text-muted">{description}</p>}
      </div>
      {action}
    </div>
  )
}

/** Squelette de chargement, avec le miroitement du thème. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={clsx('rounded-[var(--radius-sm)] bg-surface-strong', className)}
      style={{
        backgroundImage:
          'linear-gradient(90deg, transparent 0%, color-mix(in oklab, var(--text) 8%, transparent) 50%, transparent 100%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.8s linear infinite',
      }}
      aria-hidden
    />
  )
}
