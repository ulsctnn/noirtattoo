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

  const [displayText, setDisplayText] = useState("");
  const [charIndex, setCharIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const [arrayIndex, setArrayIndex] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);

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

  // Blinking phase — sadece cursor 3 kez yanıp söner, metin sabit kalır
  useEffect(() => {
    if (phase !== "blinking") return;
    let count = 0;
    const total = blinkCount * 2;
    const id = setInterval(() => {
      setCursorVisible((v) => !v);
      count++;
      if (count >= total) {
        clearInterval(id);
        setCursorVisible(true);
        setPhase("deleting");
      }
    }, blinkInterval);
    return () => clearInterval(id);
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

  // Typing/deleting: animate-pulse ile normal cursor; blinking: manuel toggle
  const cursorClass = phase === "blinking" ? "" : "animate-pulse";
  const cursorStyle = phase === "blinking"
    ? { opacity: cursorVisible ? 1 : 0, transition: `opacity ${blinkInterval * 0.3}ms` }
    : undefined;

  return (
    <span className={className}>
      {displayText}
      <span className={cursorClass} style={cursorStyle}>{cursor}</span>
    </span>
  );
}
