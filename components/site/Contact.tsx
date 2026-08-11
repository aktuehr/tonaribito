import { ArrowRight } from "lucide-react";
import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { acceptingInquiries, contactHref, inquiryNotice } from "@/lib/site";

const helpful = [
  { label: "作りたいと思ったきっかけ", body: "うまく言葉にできていなくても大丈夫です。" },
  { label: "届けたい相手", body: "「まだ決めていない」も、そのまま教えてください。" },
  { label: "いま困っていること", body: "困りごとから考えはじめることもよくあります。" },
];

export function Contact() {
  return (
    <Section id="contact">
      <div className="glass rounded-panel relative overflow-hidden px-5 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 size-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(5,134,204,0.12),rgba(5,134,204,0)_68%)]"
        />

        {acceptingInquiries ? (
          <>
            <SectionHeading
              id="contact"
              en="Contact"
              title={
                <>
                  <span className="inline-block">まずは、</span>
                  <span className="inline-block">話を聞かせてください。</span>
                </>
              }
              lead={
                <p className="leading-[2.05]">
                  まだ形になっていなくて大丈夫です。「こんなものを作りたい」「これでいいのかわからない」という段階から、一緒に考えます。
                </p>
              }
            />

            <Reveal delay={100} className="mt-11 sm:mt-12">
              {contactHref ? (
                <ActionLink href={contactHref} size="lg">
                  相談してみる
                </ActionLink>
              ) : (
                <div>
                  {/* TODO: lib/site.ts の contact に メール または フォーム URL を入れると、ここがリンクになる */}
                  <button
                    type="button"
                    disabled
                    aria-describedby="contact-preparing"
                    className="glass-quiet inline-flex h-14 items-center justify-center gap-2 rounded-full px-8 text-base text-ink-muted"
                  >
                    <span>相談してみる</span>
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </button>
                  <p
                    id="contact-preparing"
                    className="measure-wide mt-5 text-[0.9rem] leading-[1.95] text-ink-muted"
                  >
                    問い合わせ方法は現在準備中です。決まりしだい、ここにご案内を掲載します。
                  </p>
                </div>
              )}
            </Reveal>

            <Reveal delay={180} className="mt-14 border-t border-line/80 pt-10 sm:mt-16">
              <h3 className="text-[1rem] font-medium text-ink sm:text-[1.05rem]">
                話すときにあると助かること
                <span className="ml-2 text-[0.85rem] font-normal text-ink-muted">
                  （なくても大丈夫です）
                </span>
              </h3>
              <ul className="mt-7 grid gap-4 sm:grid-cols-3 sm:gap-5">
                {helpful.map((item) => (
                  <li
                    key={item.label}
                    className="rounded-card border border-white/80 bg-white/70 px-5 py-6"
                  >
                    <p className="flex items-start gap-2.5 text-[0.95rem] font-medium text-ink">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 inline-block size-1.5 shrink-0 rounded-full bg-brand-400"
                      />
                      {item.label}
                    </p>
                    <p className="mt-2.5 pl-4 text-[0.88rem] leading-[1.9] text-ink-muted">
                      {item.body}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </>
        ) : (
          /* 受付停止中。ボタンも入力の案内も置かず、状況だけを伝える。 */
          <>
            <SectionHeading
              id="contact"
              en="Contact"
              title={
                <>
                  <span className="inline-block">現在、仕事のご相談は</span>
                  <span className="inline-block">受け付けていません。</span>
                </>
              }
              lead={<p className="leading-[2.05]">{inquiryNotice.body}</p>}
            />

            <Reveal delay={120} className="mt-11 sm:mt-12">
              <p className="measure-wide border-t border-line/80 pt-9 text-[0.95rem] leading-[2] text-ink-muted sm:text-[1rem]">
                このサイトは、tonaribitoがどんな考え方で仕事をしているかをまとめたものです。受付を再開したときには、ここにご案内を掲載します。
              </p>
            </Reveal>
          </>
        )}
      </div>
    </Section>
  );
}
