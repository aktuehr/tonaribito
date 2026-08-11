import Link from "next/link";
import { ArrowRight, Lightbulb, LayoutTemplate, RefreshCcw, MessagesSquare } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { acceptingInquiries, inquiryNotice } from "@/lib/site";

const cardClass =
  "glass rounded-card flex h-full flex-col gap-5 px-6 py-8 sm:px-8 sm:py-9";

type HelpItem = {
  icon: LucideIcon;
  title: string;
  body: string;
};

const items: HelpItem[] = [
  {
    icon: Lightbulb,
    title: "Webサービスをつくりたい",
    body: "アイデア段階から整理し、設計・デザイン・プロトタイプ・実装まで考えます。",
  },
  {
    icon: LayoutTemplate,
    title: "Webサイトをつくりたい",
    body: "背景や目的を整理し、必要な情報をわかりよく伝えるWebサイトをつくります。",
  },
  {
    icon: RefreshCcw,
    title: "Webサイト・アプリを改善したい",
    body: "情報の見せ方、UI、UX、デザイン、技術面などを整理して改善します。",
  },
  {
    icon: MessagesSquare,
    title: "何をつくるべきか、一緒に考えたい",
    body: "まだアイデアが固まっていない段階から相談できます。",
  },
];

export function HelpCards() {
  return (
    <Section id="help">
      <SectionHeading
        id="help"
        en="What I Can Help With"
        title={
          <>
            <span className="inline-block">こんなことを</span>
            <span className="inline-block">相談できます。</span>
          </>
        }
        lead={
          <p className="leading-[2.05]">
            {acceptingInquiries
              ? "どこから話せばいいか決まっていなくても大丈夫です。近いものから話しはじめてください。"
              : "ふだんは、こういった内容のご相談をお受けしています。どこから話せばいいか決まっていない段階からでも大丈夫です。"}
          </p>
        }
      />

      <ul className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5">
        {items.map((item, index) => {
          const inner = (
            <>
              <span
                aria-hidden="true"
                className="grid size-12 place-items-center rounded-full border border-brand-100 bg-brand-50 text-brand-700 transition-colors duration-500 group-hover:bg-brand-100"
              >
                <item.icon className="size-5" strokeWidth={1.75} />
              </span>
              <h3 className="text-[1.1rem] leading-[1.6] font-bold text-ink sm:text-[1.18rem]">
                {item.title}
              </h3>
              <p className="text-[0.95rem] leading-[1.95] text-ink-soft sm:text-[1rem]">
                {item.body}
              </p>
            </>
          );

          return (
            <Reveal as="li" key={item.title} delay={index * 80} className="h-full">
              {acceptingInquiries ? (
                <Link
                  href="#contact"
                  className={`${cardClass} group transition-[transform,box-shadow,background-color] duration-500 ease-out hover:-translate-y-1 hover:bg-white/85 hover:shadow-lift`}
                >
                  {inner}
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-[0.88rem] text-brand-700">
                    このことを相談する
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              ) : (
                // 受付停止中は相談への動線を置かないため、カードはリンクにしない
                <div className={cardClass}>{inner}</div>
              )}
            </Reveal>
          );
        })}
      </ul>

      <Reveal delay={120}>
        <p className="measure-wide mt-10 text-[0.95rem] leading-[2] text-ink-muted sm:mt-12 sm:text-[1rem]">
          {acceptingInquiries
            ? "どれにも当てはまらない気がするときも、そのまま話してもらえれば大丈夫です。何が向いているかを一緒に考えることも、相談の内容だと思っています。"
            : inquiryNotice.short}
        </p>
      </Reveal>
    </Section>
  );
}
