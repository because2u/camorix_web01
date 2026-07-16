type SpeechStatusBadgeProps = {
  label: string;
};

export function SpeechStatusBadge({ label }: SpeechStatusBadgeProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent-strong">
      <span className="size-2 rounded-full bg-accent-strong motion-safe:animate-pulse" />
      {label}
    </span>
  );
}
