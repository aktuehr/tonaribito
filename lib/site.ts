/**
 * サイト全体で使う確定情報と「未確定情報」の置き場。
 *
 * 未確定のものは null のままにしてある。値を入れれば UI 側は自動で
 * リンク・表示に切り替わる（Contact / About / Footer を参照）。
 */

export const site = {
  name: "tonaribito",
  role: "Design Engineer",
  realName: "UEHARA Akito",
  tagline: "伝えたいことを、わかりよく。",
  description:
    "アイデアや課題を整理し、デザインと技術で形にします。「こんなものを作りたい」から、一緒に考えます。",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tonaribito.jp",
} as const;

/**
 * 現在、仕事のご相談は受け付けていない。
 *
 * false のあいだ、Hero・相談カード・Contact・Footer の相談動線は塞がれ、
 * 受付停止のお知らせに切り替わる。再開するときは true に戻すだけでよい。
 */
export const acceptingInquiries = false;

export const inquiryNotice = {
  headline: "現在、仕事のご相談は受け付けていません。",
  body: "お問い合わせを考えてくださり、ありがとうございます。いまは新しいご相談をお受けできない状況です。再開できるようになりましたら、このページでお知らせします。",
  short: "現在、新しいご相談の受付は停止しています。",
} as const;

/**
 * 問い合わせ先は未確定。
 * TODO: メールアドレス / フォーム URL のどちらかが決まったら email か formUrl に入れる。
 * TODO: 公開する SNS が決まったら socials に追加する（勝手に作らない）。
 */
export const contact: {
  email: string | null;
  formUrl: string | null;
  socials: { label: string; href: string }[];
} = {
  email: null,
  formUrl: null,
  socials: [],
};

export const isContactReady = Boolean(contact.formUrl ?? contact.email);

export const contactHref = contact.formUrl ?? (contact.email ? `mailto:${contact.email}` : null);

/** TODO: About に掲載する実名（本人確認のうえ記載する） */
export const realName: string | null = null;

export const nav = [
  { href: "#how-i-work", label: "仕事の進め方", en: "How I Work" },
  { href: "#help", label: "相談できること", en: "What I Can Help With" },
  { href: "#about", label: "tonaribitoについて", en: "About" },
  { href: "#works", label: "制作したもの", en: "Works" },
  { href: "#philosophy", label: "大切にしていること", en: "Philosophy" },
] as const;

/**
 * 公式ロゴ（背景を透過した正式データ）。形状・比率・色を変更しないこと。
 *
 * width / height は実ファイルの値。next/image がここから比率を決めるので、
 * ファイルを差し替えたときは必ずこの数値も更新する。
 */
export const logo = {
  horizontal: { src: "/brand/logo-3-yoko.png", width: 2605, height: 636 },
  vertical: { src: "/brand/logo-3-tate.png", width: 1638, height: 1638 },
  alt: "tonaribito",
} as const;
