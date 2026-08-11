"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ElementType, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** 出力するタグ。リスト項目やセクションでも使えるようにしている。 */
  as?: ElementType;
  /** ミリ秒。同じ塊の中で順に現れるときだけ使う。 */
  delay?: number;
  className?: string;
};

/**
 * 画面に入ったら一度だけ、ゆっくり浮かび上がる。
 * 演出のためではなく、上から順に読ませるための補助。
 * 見た目だけの変化なので再レンダリングは起こさず、属性を直接切り替える。
 * prefers-reduced-motion 時は globals.css 側で無効化される。
 */
export function Reveal({ children, as: Tag = "div", delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reveal = () => element.setAttribute("data-revealed", "true");

    if (typeof IntersectionObserver === "undefined") {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal();
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const style = delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;

  return (
    <Tag ref={ref} data-reveal="" data-revealed="false" style={style} className={className}>
      {children}
    </Tag>
  );
}
