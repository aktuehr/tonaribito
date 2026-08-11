import { Conversation } from "@/components/site/Conversation";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";

const steps = [
  { no: "01", title: "背景を知る", body: "なぜ作りたいのか。" },
  { no: "02", title: "目的を整理する", body: "何を実現したいのか。" },
  { no: "03", title: "利用者を考える", body: "誰に届けたいのか。" },
  { no: "04", title: "方法を考える", body: "本当に必要なものは何か。" },
  { no: "05", title: "形にする", body: "デザインと技術で実現する。" },
];

const options = [
  "Webサイトを作る",
  "Webサイトを作らない",
  "別の方法を使う",
  "既存のものを改善する",
];

export function HowIWork() {
  return (
    <Section id="how-i-work">
      <SectionHeading
        id="how-i-work"
        en="How I Work"
        title="理解してから、つくる。"
        lead={
          <p className="leading-[2.05]">
            依頼されたものを、そのまま作るわけではありません。「Webサイトを作りたい」と言われたら、まず「なぜWebサイトを作りたいと思ったのか」から一緒に考えます。
          </p>
        }
      />

      <div className="mt-14 sm:mt-16">
        <Conversation />
      </div>

      <ol className="mt-12 space-y-3 sm:mt-14 sm:space-y-4">
        {steps.map((step, index) => (
          <Reveal as="li" key={step.no} delay={index * 60}>
            <div className="glass-quiet rounded-card flex items-start gap-4 px-5 py-5 transition-colors duration-500 hover:bg-white/85 sm:items-center sm:gap-7 sm:px-8 sm:py-6">
              <span
                aria-hidden="true"
                className="mt-0.5 grid size-11 shrink-0 place-items-center rounded-full border border-brand-200 bg-white font-en text-[0.8rem] font-medium text-brand-700 shadow-[0_6px_16px_-10px_rgba(5,134,204,0.6)] sm:size-12 sm:text-[0.85rem]"
              >
                {step.no}
              </span>
              <div className="sm:flex sm:flex-1 sm:items-baseline sm:gap-8">
                <h3 className="text-[1.05rem] font-medium text-ink sm:w-52 sm:shrink-0 sm:text-[1.1rem]">
                  <span className="sr-only">{step.no}｜</span>
                  {step.title}
                </h3>
                <p className="mt-1 text-[0.95rem] text-ink-soft sm:mt-0 sm:text-[1rem]">
                  {step.body}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-12 sm:mt-16">
        <div className="glass rounded-panel relative overflow-hidden px-5 py-9 sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(5,134,204,0.12),rgba(5,134,204,0)_70%)]"
          />
          <h3 className="text-[1.2rem] font-bold text-ink sm:text-[1.35rem]">
            方法は、ひとつではありません。
          </h3>
          <p className="measure-wide mt-5 text-[0.98rem] leading-[2.05] text-ink-soft sm:text-[1.02rem]">
            背景、目的、利用者、価値観などを理解して要求を整理すると、進め方の選択肢が見えてきます。たとえば、こんな道があります。
          </p>
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {options.map((option) => (
              <li
                key={option}
                className="rounded-full border border-brand-200/80 bg-white/80 px-4 py-2 text-[0.88rem] text-brand-900 sm:text-[0.92rem]"
              >
                {option}
              </li>
            ))}
          </ul>
          <p className="measure-wide mt-7 text-[0.98rem] leading-[2.05] text-ink-soft sm:text-[1.02rem]">
            それぞれのメリット・デメリットを説明したうえで、「自分ならこちらをおすすめします」という意見もお伝えします。そのうえで、最終的な意思決定は一緒に行います。
          </p>
          <p className="mt-9 border-t border-line/80 pt-8 text-[1.05rem] leading-[1.9] font-medium text-brand-900 sm:text-[1.15rem]">
            選択肢を増やす。
            <br className="sm:hidden" />
            でも、判断材料を丸投げしない。
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
