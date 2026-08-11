import Link from "next/link";
import { Logo } from "@/components/site/Logo";
import { container } from "@/components/ui/Section";
import { acceptingInquiries, contact, inquiryNotice, nav, site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-8 border-t border-line/70 bg-white/80 py-14 backdrop-blur-xl sm:py-16">
      <div className={container}>
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between lg:gap-16">
          <div>
            <Logo className="h-7 w-auto" sizes="200px" />
            <p className="mt-6 text-[0.95rem] leading-[1.95] text-ink-soft">
              {site.tagline}
              <br />
              <span className="font-en text-[0.8rem] tracking-[0.14em] text-ink-muted">
                {site.role} / {site.realName}
              </span>
            </p>
          </div>

          <div className="flex flex-col gap-10 sm:flex-row sm:gap-16">
            <nav aria-label="フッター">
              <h2 className="font-en text-[0.68rem] tracking-[0.2em] text-ink-muted uppercase">
                Sections
              </h2>
              <ul className="mt-5 space-y-3">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[0.92rem] text-ink-soft transition-colors duration-300 hover:text-brand-800"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="font-en text-[0.68rem] tracking-[0.2em] text-ink-muted uppercase">
                Contact
              </h2>
              {/* TODO: 問い合わせ先・SNS が決まったら lib/site.ts の contact に追記する */}
              {!acceptingInquiries ? (
                <p className="mt-5 max-w-64 text-[0.88rem] leading-[1.9] text-ink-muted">
                  {inquiryNotice.headline}
                </p>
              ) : contact.socials.length > 0 ? (
                <ul className="mt-5 space-y-3">
                  {contact.socials.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-[0.92rem] text-ink-soft transition-colors duration-300 hover:text-brand-800"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-5 max-w-64 text-[0.88rem] leading-[1.9] text-ink-muted">
                  問い合わせ方法は準備中です。
                  <br />
                  <Link href="#contact" className="text-brand-700 hover:text-brand-800">
                    Contactを見る
                  </Link>
                </p>
              )}
            </div>
          </div>
        </div>

        <p className="mt-14 flex items-center gap-3 border-t border-line/70 pt-8 font-en text-[0.75rem] tracking-[0.08em] text-ink-muted">
          <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-brand-200" />©{" "}
          {year} {site.name}
        </p>
      </div>
    </footer>
  );
}
