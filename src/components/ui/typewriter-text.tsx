"use client";

import * as React from "react";
import { useEffect, useState } from "react";

type Phase = "typing" | "blinking" | "deleting";

export interface TypewriterProps {
  text: string | string[];
  speed?: number;
  cursor?: string;
  loop?: boolean;
  deleteSpeed?: number;
  blinkCount?: number;
  blinkInterval?: number;
  className?: string;
}

export function Typewriter({
  text,
  speed = 100,
  cursor = "|",
  loop = false,
  deleteSpeed = 50,
  blinkCount = 3,
  blinkInterval = 350,
  className,
}: TypewriterProps) {
  const textArray = Array.isArray(text) ? text : [text];

  // İlk metin hemen görünsün — boş başlayıp 1s bekletme yok
  const [displayText, setDisplayText] = useState(textArray[0] ?? "");
  const [charIndex, setCharIndex] = useState(textArray[0]?.length ?? 0);
  const [phase, setPhase] = useState<Phase>("blinking");
  const [arrayIndex, setArrayIndex] = useState(0);

  const currentText = textArray[arrayIndex] || "";

  // Typing phase
  useEffect(() => {
    if (phase !== "typing") return;
    if (charIndex < currentText.length) {
      const t = setTimeout(() => {
        setDisplayText((p) => p + currentText[charIndex]);
        setCharIndex((p) => p + 1);
      }, speed);
      return () => clearTimeout(t);
    }
    if (loop) setPhase("blinking");
  }, [phase, charIndex, currentText, speed, loop]);

  // Blinking phase — belirtilen süre bekle, sonra sil
  useEffect(() => {
    if (phase !== "blinking") return;
    const id = setTimeout(() => setPhase("deleting"), blinkCount * blinkInterval * 2);
    return () => clearTimeout(id);
  }, [phase, blinkCount, blinkInterval]);

  // Deleting phase
  useEffect(() => {
    if (phase !== "deleting") return;
    if (displayText.length > 0) {
      const t = setTimeout(() => {
        setDisplayText((p) => p.slice(0, -1));
      }, deleteSpeed);
      return () => clearTimeout(t);
    }
    setCharIndex(0);
    setArrayIndex((p) => (p + 1) % textArray.length);
    setPhase("typing");
  }, [phase, displayText, deleteSpeed, textArray.length]);

  return (
    <span className={className}>
      {displayText}
      <span className="typewriter-cursor">{cursor}</span>
    </span>
  );
}
