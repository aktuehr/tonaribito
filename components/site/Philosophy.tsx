import { Logo } from "@/components/site/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";

const moments = ["相談を受けるとき", "つくっているとき", "お渡しするとき", "使い始めてから"];

const words = [
  "あなたの隣人を自分自身のように愛せよ。",
  "あらゆるすべての事を尽くして愛せよ。",
];

export function Philosophy() {
  return (
    <Section id="philosophy">
      <SectionHeading
        id="philosophy"
        en="Philosophy"
        title={
          <>
            <span className="inline-block">人を支える</span>
            <span className="inline-block">器になりたい。</span>
          </>
        }
      />

      <div className="mt-12 grid gap-10 sm:mt-14 lg:grid-cols-[0.72fr_1.28fr] lg:items-start lg:gap-14">
        <Reveal>
          {/* 公式ロゴを無改変で置く。淡い面なので内側の抜きも自然に見える */}
          <div className="glass rounded-panel mx-auto w-full max-w-80 px-8 py-10 sm:px-10 sm:py-12 lg:max-w-none">
            <Logo variant="vertical" className="mx-auto h-auto w-40 sm:w-44" sizes="200px" />
          </div>
        </Reveal>

        <Reveal delay={120} className="space-y-6 text-[1rem] leading-[2.1] text-ink-soft sm:text-[1.05rem]">
          <p>
            tonaribitoのロゴには、「人を支える器になりたい」という思いを込めています。中央にいる人は自分自身、それを囲む円は、人を支える器です。
          </p>
          <p>
            その根っこにあるのは、次のような考え方です。
          </p>
          <ul className="space-y-4 border-l-2 border-brand-200 pl-5 sm:pl-7">
            {words.map((word) => (
              <li
                key={word}
                className="text-[1.05rem] leading-[1.9] font-medium text-brand-900 sm:text-[1.15rem]"
              >
                {word}
              </li>
            ))}
          </ul>
          <p>
            tonaribitoにとってこれは、人に対して誠実に仕事をする、という意味の言葉です。自分の見せ場をつくるための仕事にはしたくない、と思っています。
          </p>
        </Reveal>
      </div>

      <Reveal delay={80} className="mt-14 sm:mt-16">
        <div className="glass rounded-panel relative overflow-hidden px-5 py-10 sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 left-1/2 size-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(5,134,204,0.10),rgba(5,134,204,0)_70%)]"
          />
          <h3 className="text-center text-[1.1rem] font-bold text-ink sm:text-[1.25rem]">
            いつも、愛を持って接したい。
          </h3>

          <div className="relative mt-10">
            <span
              aria-hidden="true"
              className="absolute top-2.5 right-[12.5%] left-[12.5%] hidden h-px bg-line sm:block"
            />
            <ul className="grid grid-cols-2 gap-y-9 sm:grid-cols-4">
              {moments.map((moment) => (
                <li key={moment} className="flex flex-col items-center px-2 text-center">
                  <span
                    aria-hidden="true"
                    className="grid size-5 place-items-center rounded-full border border-brand-300 bg-white"
                  >
                    <span className="size-1.5 rounded-full bg-brand-500" />
                  </span>
                  <p className="mt-4 text-[0.9rem] text-ink sm:text-[0.95rem]">{moment}</p>
                </li>
              ))}
            </ul>
          </div>

          <p className="measure mx-auto mt-10 text-center text-[0.98rem] leading-[2.05] text-ink-soft sm:text-[1.02rem]">
            相談を受けるときから、使い始めたあとまで。最後に「お願いしてよかった」と言ってもらえることを、いちばん大切にしています。
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
