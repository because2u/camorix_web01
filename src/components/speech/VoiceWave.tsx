type VoiceWaveProps = {
  tone?: "ai" | "user";
};

const bars = [18, 34, 52, 28, 44, 22, 56, 32, 46, 24];

export function VoiceWave({ tone = "ai" }: VoiceWaveProps) {
  const color = tone === "ai" ? "bg-accent" : "bg-accent-strong";

  return (
    <div
      aria-hidden="true"
      className="mx-auto flex h-16 max-w-64 items-center justify-center gap-1.5"
    >
      {bars.map((height, index) => (
        <span
          className={`${color} wave-bar w-2 rounded-full`}
          key={`${height}-${index}`}
          style={{
            height,
            animationDelay: `${index * 90}ms`,
          }}
        />
      ))}
    </div>
  );
}
