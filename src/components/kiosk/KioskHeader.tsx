type KioskHeaderProps = {
  eyebrow?: string;
  title?: string;
  progress?: string;
};

export function KioskHeader({
  eyebrow,
  title = "스마트문진",
  progress,
}: KioskHeaderProps) {
  return (
    <header className="flex min-h-16 items-center justify-between gap-4 border-b border-line-soft bg-surface/95 px-5 py-4 shrink-0">
      <div>
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-strong mb-1">
            {eyebrow}
          </p>
        )}
        <p className="text-lg font-semibold leading-none text-slate-800">
          {title}
        </p>
      </div>
      {progress ? (
        <p className="rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent-strong">
          {progress}
        </p>
      ) : null}
    </header>
  );
}
