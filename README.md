# tonaribito

Design Engineer / tonaribito のWebサイト。

「伝えたいことを、わかりよく。」をメインメッセージに、**制作実績を並べるサイトではなく、相談する前の不安を減らすサイト**として作っています。

## 技術スタック

| | |
| --- | --- |
| フレームワーク | Next.js 16（App Router） |
| 言語 | TypeScript 5 |
| スタイル | Tailwind CSS 4 |
| アイコン | lucide-react |
| フォント | Zen Kaku Gothic New / Inter（`next/font/google` で self-host） |

正確なバージョンは `package.json` と `package-lock.json` を参照してください。

## 開発

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 本番ビルド
npm start       # ビルド結果を起動
npm run lint    # ESLint
npx tsc --noEmit  # 型チェック
```

## 構成

```
app/
  layout.tsx        フォント / metadata / 構造化データ
  page.tsx          トップページ（セクションの並び順）
  globals.css       デザイントークン・glass ユーティリティ・モーション
components/
  site/             セクション単位のコンポーネント
  ui/               Section / SectionHeading / ActionLink / Reveal
content/
  works.ts          Works のデータ（追加はここに1件足すだけ）
lib/
  site.ts           サイト共通の情報と、未確定情報の置き場
public/brand/       公式ロゴ（無改変コピー）
```

ページの流れは「メッセージ → 仕事の姿勢 → 相談できること → 何者か → 実績 → 思想 → 相談」。
「どういう考え方で仕事をする人なのか」を理解したあとに実績を見る順番にしています。

## ロゴの取り扱い

`public/brand/` のファイルは、正式なブランドアセット（`logo-3-yoko.png` / `logo-3-tate.png`、背景透過版）です。

- 形状・比率・色の変更、シンボルだけの切り出し、線画化・3D化などは行わない
- マーク内側の抜き（人の頭、器のすき間）も透過されているため、背景の色がそのまま出る。**白〜淡い色の面の上だけで使い**、濃い色や写真の上には置かない
- サイト内の円やガラス表現はロゴから着想を得たグラフィックであり、ロゴそのものではない

サイズ指定は `<Logo className="h-7 w-auto" />` のように、**必ず片方を `auto`** にしてください（比率が崩れます）。

ファイルを差し替えたときは、`lib/site.ts` の `logo` にある `width` / `height` も実ファイルの値に更新してください。next/image がこの数値で比率を決めるため、ずれると表示が歪みます。

### 差し替えても古いロゴが表示されるとき

同じファイル名で差し替えると、next/image の最適化キャッシュに変換前の結果が残ることがあります。ブラウザにはWebP版が配信されるため、「PNGを直接開くと新しいのに、サイト上では古いまま」という状態になります。

```bash
rm -rf .next/cache/images   # ディスク上のキャッシュを削除
```

そのうえで**開発サーバーを再起動**してください（実行中のプロセスがメモリ上にもキャッシュを持っています）。ブラウザ側もハードリロード（⌘⇧R）してください。

## 未確定情報（TODO）

現時点で確定していないものは創作せず、`lib/site.ts` に空のまま置いています。値を入れると表示・リンクが自動で切り替わります。

- [ ] `contact.email` または `contact.formUrl` — 問い合わせ先。未設定のあいだ、Contact のボタンは無効＋「準備中」の案内になります
- [ ] `contact.socials` — 公開するSNS
- [ ] `realName` — About に掲載する実名
- [ ] `NEXT_PUBLIC_SITE_URL` — 公開ドメイン（OG画像・構造化データの絶対URLに使用）
- [ ] `content/works.ts` の `media` — 掲載可否を確認できた制作物の画像。未設定のあいだは抽象的な面で表示します
- [ ] favicon — 現在は公式ロゴ（縦組み・透過 PNG）をそのまま指定しています。必要なら専用アイコンに差し替えてください
- [x] OGP 画像 — `public/og.png`（1200×630）。`npm run build` の前に `scripts/generate-og.tsx` で自動生成。縦組みロゴを安全域内に載せる

## アクセシビリティ / モーション

- ランドマーク（header / main / footer）、`aria-labelledby` によるセクション見出しの紐付け、スキップリンクあり
- 本文の文字色とブランドカラーは白背景でコントラスト比 4.5:1 以上のものを使用（`globals.css` のコメント参照）
- スクロール時のフェードは情報を順に読ませるための補助。`prefers-reduced-motion: reduce` ですべて停止します
