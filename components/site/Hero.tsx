import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/Reveal";
import { container } from "@/components/ui/Section";
import { acceptingInquiries, inquiryNotice, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-48 lg:pb-32"
    >
      {/* Hero だけに置く、ゆっくり呼吸する円 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-drift absolute top-[14%] left-1/2 size-[22rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.9),rgba(201,228,247,0.35)_55%,rgba(5,134,204,0.10)_100%)] blur-[6px] sm:size-[30rem]" />
        <div className="absolute top-[10%] left-1/2 size-[26rem] -translate-x-1/2 rounded-full border border-white/70 sm:size-[35rem]" />
      </div>

      <div className={`${container} flex flex-col items-center text-center`}>
        <Reveal>
          <h1
            id="hero-title"
            className="text-[2.15rem] leading-[1.42] font-bold tracking-[0.01em] text-ink sm:text-[3.1rem] sm:leading-[1.38] lg:text-[3.9rem]"
          >
            <span className="block sm:inline">伝えたいことを、</span>
            <span className="block text-brand-700 sm:inline">わかりよく。</span>
          </h1>
        </Reveal>

        <Reveal delay={90}>
          <p className="mt-7 flex items-center justify-center gap-2.5 font-en text-[0.78rem] tracking-[0.2em] text-ink-muted sm:text-[0.85rem]">
            <Logo
              priority
              className="h-16 w-auto sm:h-20 lg:h-25"
              sizes="(max-width: 640px) 280px, 440px"
            />
            {/* <span>{site.role}</span>
            <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-brand-400" />
            <span className="text-ink">{site.name}</span> */}
          </p>
        </Reveal>

        <Reveal delay={180}>
          <p className="measure mt-9 text-left text-[1.02rem] leading-[2.05] text-ink-soft sm:text-center sm:text-[1.1rem]">
            アイデアや課題を整理し、デザインと技術で形にします。
            <br className="hidden sm:block" />
            「こんなものを作りたい」から、一緒に考えます。
          </p>
        </Reveal>

        <Reveal delay={260} className="mt-11 w-full">
          {acceptingInquiries ? (
            <>
              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
                <ActionLink href="#contact" size="lg">
                  相談してみる
                </ActionLink>
                <ActionLink href="#how-i-work" variant="secondary" size="lg" withArrow={false}>
                  仕事の進め方を見る
                </ActionLink>
              </div>
              <p className="mt-7 text-[0.85rem] text-ink-muted sm:text-[0.9rem]">
                まだ形になっていない「こんなものがあったらいい」からでも大丈夫です。
              </p>
            </>
          ) : (
            <>
              <p className="glass-quiet rounded-card mx-auto max-w-md px-6 py-4 text-[0.95rem] leading-[1.9] text-ink sm:text-[1rem]">
                {inquiryNotice.headline}
              </p>
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
                <ActionLink href="#how-i-work" size="lg">
                  仕事の進め方を見る
                </ActionLink>
                <ActionLink href="#works" variant="secondary" size="lg" withArrow={false}>
                  制作したものを見る
                </ActionLink>
              </div>
            </>
          )}
        </Reveal>
      </div>

      {/* セクションをつなぐ円 */}
      <div aria-hidden="true" className="mt-16 flex items-center justify-center sm:mt-24">
        <span className="h-px w-16 bg-gradient-to-r from-transparent to-brand-200" />
        <span className="mx-3 size-2 rounded-full border border-brand-300 bg-white" />
        <span className="h-px w-16 bg-gradient-to-l from-transparent to-brand-200" />
      </div>
    </section>
  );
}
