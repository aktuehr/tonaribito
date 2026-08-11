import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { realName, site } from "@/lib/site";

const media = [
  "Webサイト",
  "WebサービスのUI",
  "パンフレット",
  "ショップカード",
  "POP",
  "プライスカード",
  "Instagramのサポート",
];

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        id="about"
        en="About"
        title={
          <>
            {/* 日本語が語の途中で折り返さないように、意味の区切りで塊にしている */}
            <span className="inline-block">デザインと実装の</span>
            <span className="inline-block">あいだを、</span>
            <span className="inline-block">行き来します。</span>
          </>
        }
      />

      <div className="mt-12 grid gap-10 sm:mt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <Reveal className="space-y-6 text-[1rem] leading-[2.1] text-ink-soft sm:text-[1.05rem]">
          <p>
            tonaribitoは、{site.role}
            として活動している個人事業です。アイデアや課題を整理することから、UI/UXを考え、デザインし、プロトタイプをつくり、実装するところまでを、ひとつづきの仕事として引き受けています。
          </p>
          <p>
            自分でデザインしたものを自分で実装するので、技術的な制約を理解したうえで画面を設計できます。「これは実現できるのか」を確かめながらUIを考え、必要ならアイデア段階のうちにプロトタイプをつくって、手で触れる形にして確かめます。AIも道具として使い、考えを早く形にすることを大切にしています。
          </p>
          <p>
            デザイナーとエンジニアのあいだに立って言葉を渡したり、プロジェクト全体を見ながら進めたりすることもあります。「デザインだけ」「コードだけ」と区切らないほうが、話が早く進み、できあがるものも良くなると考えています。
          </p>
          <p>
            tonaribitoは、自分自身を「デジタルとアナログをつなぐ人」と言うことがあります。ただ、つなぐこと自体が目的ではありません。媒体は手段です。伝えたいこと、目的、利用者に合わせて、何が一番適しているかを考えた結果として、Webサイトになることもあれば、紙になることもあります。
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="glass rounded-panel px-6 py-8 sm:px-9 sm:py-10">
            <h3 className="font-en text-[0.68rem] tracking-[0.2em] text-ink-muted uppercase">
              Profile
            </h3>
            <dl className="mt-6 space-y-4 text-[0.95rem] sm:text-[1rem]">
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-line/70 pb-4">
                <dt className="w-16 shrink-0 text-[0.85rem] text-ink-muted">屋号</dt>
                <dd className="text-ink">{site.name}</dd>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-line/70 pb-4">
                <dt className="w-16 shrink-0 text-[0.85rem] text-ink-muted">役割</dt>
                <dd className="text-ink">{site.role}</dd>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
                <dt className="w-16 shrink-0 text-[0.85rem] text-ink-muted">名前</dt>
                <dd className="text-ink">{site.realName}</dd>
              </div>
            </dl>

            <h3 className="mt-9 border-t border-line/70 pt-8 text-[0.95rem] font-medium text-ink">
              つくってきたもの
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {media.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-brand-100 bg-white/70 px-3.5 py-1.5 text-[0.85rem] text-ink-soft"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.88rem] leading-[1.9] text-ink-muted">
              デジタルとアナログ、どちらかに寄せるためではなく、目的に合うほうを選ぶために両方をやってきました。
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
