import Image from "next/image";
import { logo } from "@/lib/site";

/**
 * tonaribito の公式ロゴ。
 *
 * public/brand/ のファイルは正式なブランドアセット（背景透過版）。
 * 形状・比率・色の変更、シンボルだけの切り出し、線画化などは行わない。
 *
 * マーク内側の抜き（人の頭、器のすき間）も透過されているため、
 * 背景の色がそのまま出る。白〜淡い色の面の上だけで使い、
 * 濃い色や写真の上には置かない。
 */
type LogoProps = {
  variant?: "horizontal" | "vertical";
  /** 比率を崩さないため、片方を auto にしたサイズ指定を必ず渡す（例: h-7 w-auto） */
  className: string;
  priority?: boolean;
  sizes?: string;
};

export function Logo({
  variant = "horizontal",
  className,
  priority = false,
  sizes = "240px",
}: LogoProps) {
  const asset = logo[variant];

  return (
    <Image
      src={asset.src}
      width={asset.width}
      height={asset.height}
      alt={logo.alt}
      priority={priority}
      sizes={sizes}
      className={className}
    />
  );
}
