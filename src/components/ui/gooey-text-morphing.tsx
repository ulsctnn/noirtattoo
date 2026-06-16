"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface GooeyTextProps {
  texts: string[];
  morphTime?: number;
  cooldownTime?: number;
  className?: string;
  textClassName?: string;
}

export function GooeyText({
  texts,
  morphTime = 1,
  cooldownTime = 0.25,
  className,
  textClassName
}: GooeyTextProps) {
  const text1Ref = React.useRef<HTMLSpanElement>(null);
  const text2Ref = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    // Crossfade'i iki span üzerine dağıt: text1 = aktif kelime, text2 = sıradaki.
    // fraction 0 → aktif net, sıradaki gizli; fraction 1 → tam tersi.
    const setMorph = (fraction: number) => {
      const t1 = text1Ref.current;
      const t2 = text2Ref.current;
      if (!t1 || !t2) return;

      t2.style.filter = `blur(${Math.min(8 / fraction - 8, 100)}px)`;
      t2.style.opacity = `${Math.pow(fraction, 0.4) * 100}%`;

      const inv = 1 - fraction;
      t1.style.filter = `blur(${Math.min(8 / inv - 8, 100)}px)`;
      t1.style.opacity = `${Math.pow(inv, 0.4) * 100}%`;
    };

    let rafId = 0;
    let start = 0;
    // Her kelimenin toplam süresi: önce hold (cooldownTime), sonra morph (morphTime).
    const cycle = morphTime + cooldownTime;

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (!start) start = now;

      const elapsed = (now - start) / 1000;
      const progress = elapsed / cycle; // kesirli kelime ilerlemesi
      const index = Math.floor(progress) % texts.length;
      const phase = (progress - Math.floor(progress)) * cycle; // bu kelimedeki saniye

      const t1 = text1Ref.current;
      const t2 = text2Ref.current;
      if (!t1 || !t2) return;

      // İçerik her karede deterministik atanır; geçişte aktif kelime iki span'de
      // örtüştüğü için "bir kare net gösterip geri çekme" sıçraması oluşmaz.
      const next = texts[index];
      const following = texts[(index + 1) % texts.length];
      if (t1.textContent !== next) t1.textContent = next;
      if (t2.textContent !== following) t2.textContent = following;

      // Hold fazında fraction 0 (aktif kelime net durur), ardından düzgün crossfade.
      const fraction =
        phase < cooldownTime ? 0 : (phase - cooldownTime) / morphTime;
      setMorph(Math.min(fraction, 1));
    };

    rafId = requestAnimationFrame(render);

    return () => {
      // rAF döngüsünü durdur. StrictMode/remount'ta ikinci bir döngünün
      // aynı span'leri güncelleyip titremeye yol açmasını engeller.
      cancelAnimationFrame(rafId);
    };
  }, [texts, morphTime, cooldownTime]);

  return (
    <div className={cn("relative", className)}>
      <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
        <defs>
          <filter id="threshold">
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                      0 0 0 255 -140"
            />
          </filter>
        </defs>
      </svg>

      <div
        className="flex items-center justify-center"
        style={{ filter: "url(#threshold)" }}
      >
        <span
          ref={text1Ref}
          className={cn(
            "absolute inline-block select-none text-center text-6xl md:text-[60pt]",
            "text-foreground",
            textClassName
          )}
        />
        <span
          ref={text2Ref}
          className={cn(
            "absolute inline-block select-none text-center text-6xl md:text-[60pt]",
            "text-foreground",
            textClassName
          )}
        />
      </div>
    </div>
  );
}
