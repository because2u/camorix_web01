"use client";

import { useEffect, useState } from "react";

type TypingTextProps = {
  text: string;
  speed?: number;
};

export function TypingText({ text, speed = 32 }: TypingTextProps) {
  const [visibleLength, setVisibleLength] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setVisibleLength((length) => {
        if (length >= text.length) {
          window.clearInterval(interval);
          return length;
        }

        return length + 1;
      });
    }, speed);

    return () => window.clearInterval(interval);
  }, [speed, text]);

  return (
    <>
      {text.slice(0, visibleLength)}
      <span className="typing-caret ml-1 inline-block h-5 w-0.5 translate-y-1 bg-accent-strong" />
    </>
  );
}
