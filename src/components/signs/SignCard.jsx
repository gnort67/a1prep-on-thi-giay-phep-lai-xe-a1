import SignIcon from './SignIcon'

export default function SignCard({ sign, onClick }) {
  return (
    <button
      onClick={() => onClick?.(sign)}
      className="focus-ring flex w-full flex-col items-center gap-2.5 rounded-2xl border border-ink-200 bg-white p-4 text-center shadow-card transition hover:-translate-y-0.5 hover:shadow-pop dark:border-ink-800 dark:bg-ink-900"
    >
      <SignIcon group={sign.group} size={56} />
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wide text-brand-600 dark:text-brand-400">{sign.code}</p>
        <p className="mt-0.5 text-[13px] font-semibold leading-snug text-ink-800 dark:text-ink-100">{sign.name}</p>
      </div>
    </button>
  )
}
