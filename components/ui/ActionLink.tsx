import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "quiet";
type Size = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[background-color,color,box-shadow,transform] duration-300 ease-out";

const variants: Record<Variant, string> = {
  // 白文字とのコントラスト比を 5.8:1 以上確保するため brand-700 を使う
  primary:
    "bg-brand-700 text-white shadow-soft hover:bg-brand-800 hover:shadow-lift hover:-translate-y-0.5",
  secondary: "glass text-ink hover:bg-white/90 hover:shadow-lift hover:-translate-y-0.5",
  quiet: "text-brand-700 hover:text-brand-800",
};

const sizes: Record<Size, string> = {
  md: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-8 text-base sm:text-[1.05rem]",
};

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  className?: string;
  onClick?: () => void;
};

export function ActionLink({
  href,
  children,
  variant = "primary",
  size = "md",
  withArrow = true,
  className = "",
  onClick,
}: ActionLinkProps) {
  const isInternal = href.startsWith("#") || href.startsWith("/");
  const classes = `${base} ${variants[variant]} ${
    variant === "quiet" ? "" : sizes[size]
  } ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {withArrow ? (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
        />
      ) : null}
    </>
  );

  if (isInternal) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      onClick={onClick}
      target="_blank"
      rel="noreferrer noopener"
    >
      {content}
    </a>
  );
}
