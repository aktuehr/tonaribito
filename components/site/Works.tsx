import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { works, type Work } from "@/content/works";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";

function WorkVisual({ work }: { work: Work }) {
  if (work.media) {
    return (
      <div className="rounded-card relative aspect-16/9 overflow-hidden border border-white/70 shadow-soft lg:aspect-4/3">
        <Image src={work.media.src} alt={work.media.alt} fill className="object-cover" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="rounded-card relative aspect-16/9 overflow-hidden border border-white/70 shadow-soft lg:aspect-4/3"
      style={{
        backgroundImage: `radial-gradient(circle at 72% 22%, ${work.accent.to}, transparent 62%), linear-gradient(150deg, #ffffff 8%, ${work.accent.to} 58%, ${work.accent.from} 150%)`,
      }}
    >
      {/* 高さ基準で正円にしておくと、画面幅で比率が変わっても円のままになる */}
      <div className="absolute top-1/2 left-1/2 aspect-square h-[64%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60" />
      <div className="absolute top-1/2 left-1/2 aspect-square h-[96%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/35" />
      <div
        className="absolute top-1/2 left-1/2 aspect-square h-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/60 blur-[1px]"
        style={{ boxShadow: `0 20px 60px -20px ${work.accent.from}` }}
      />
    </div>
  );
}

export function Works() {
  return (
    <Section id="works">
      <SectionHeading
        id="works"
        en="Works"
        title={
          <>
            <span className="inline-block">実際に、</span>
            <span className="inline-block">こんなものを</span>
            <span className="inline-block">つくってきました。</span>
          </>
        }
        lead={
          <p className="leading-[2.05]">
            数を並べるより、どんな相談から始まって、何を考えて、どうなったのかをお伝えします。
          </p>
        }
      />

      <div className="mt-12 space-y-6 sm:mt-14 sm:space-y-8">
        {works.map((work, index) => {
          const number = String(index + 1).padStart(2, "0");

          return (
            <Reveal as="article" key={work.slug} delay={index * 60}>
              <div className="glass rounded-panel px-5 py-8 sm:px-9 sm:py-10 lg:px-11 lg:py-12">
                <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
                  <WorkVisual work={work} />

                  <div>
                    <p className="flex flex-wrap items-center gap-3">
                      <span className="font-en text-[0.75rem] tracking-[0.18em] text-brand-700">
                        {number}
                      </span>
                      <span aria-hidden="true" className="h-px w-6 bg-brand-200" />
                      <span className="text-[0.85rem] text-ink-muted">{work.kind}</span>
                    </p>
                    <h3 className="mt-4 text-[1.4rem] font-bold text-ink sm:text-[1.6rem]">
                      {work.title}
                    </h3>
                    <p className="mt-5 text-[0.98rem] leading-[2] text-ink-soft sm:text-[1.02rem]">
                      {work.lead}
                    </p>

                    <h4 className="mt-8 text-[0.8rem] tracking-[0.06em] text-ink-muted">担当</h4>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {work.roles.map((role) => (
                        <li
                          key={role}
                          className="rounded-full border border-brand-100 bg-white/75 px-3.5 py-1.5 text-[0.85rem] text-ink-soft"
                        >
                          {role}
                        </li>
                      ))}
                    </ul>

                    {work.craft ? (
                      <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[0.88rem]">
                        {work.craft.map((item) => (
                          <div key={item.label} className="flex items-baseline gap-2.5">
                            <dt className="text-ink-muted">{item.label}</dt>
                            <dd className="text-ink">{item.value}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}

                    <details className="group mt-8 border-t border-line/80 pt-6">
                      <summary className="flex cursor-pointer list-none items-center gap-2 text-[0.92rem] font-medium text-brand-700 transition-colors duration-300 hover:text-brand-800 sm:text-[0.95rem]">
                        相談のはじまりから、つくったものまで
                        <ChevronDown
                          aria-hidden="true"
                          className="size-4 transition-transform duration-300 group-open:rotate-180"
                        />
                      </summary>
                      <dl className="mt-7 space-y-6">
                        {work.blocks.map((block) => (
                          <div key={block.label}>
                            <dt className="flex items-center gap-2.5 text-[0.85rem] font-medium text-brand-800">
                              <span
                                aria-hidden="true"
                                className="inline-block size-1.5 rounded-full bg-brand-300"
                              />
                              {block.label}
                            </dt>
                            <dd className="mt-2 pl-4 text-[0.95rem] leading-[2.05] text-ink-soft sm:text-[1rem]">
                              {block.body}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      {work.note ? (
                        <p className="mt-7 rounded-2xl bg-brand-50/80 px-4 py-3 text-[0.85rem] leading-[1.85] text-ink-muted">
                          {work.note}
                        </p>
                      ) : null}
                    </details>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={80}>
        <p className="mt-9 text-[0.85rem] leading-[1.9] text-ink-muted sm:mt-10">
          ※ 掲載できる画像の準備が整うまで、文章でご紹介しています。
        </p>
      </Reveal>
    </Section>
  );
}
