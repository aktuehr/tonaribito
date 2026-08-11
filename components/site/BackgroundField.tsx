/**
 * サイト全体の背景。
 * ロゴの「人を支える器」という考え方から、円と柔らかな光だけを展開している。
 * ロゴそのものではないので、意味を説明する要素は置かない。
 */
export function BackgroundField() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-brand-50" />

      {/* 中央上の光。ページを開いた瞬間の空気をつくる */}
      <div className="animate-drift absolute -top-[26vh] left-1/2 h-[52rem] w-[52rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(5,134,204,0.15),rgba(5,134,204,0)_70%)] blur-[2px]" />

      {/* 包む線。輪郭だけの大きな円 */}
      <div className="absolute top-[8vh] left-1/2 hidden h-[42rem] w-[42rem] -translate-x-1/2 rounded-full border border-brand-200/50 sm:block" />
      <div className="absolute top-[24vh] left-1/2 hidden h-[64rem] w-[64rem] -translate-x-1/2 rounded-full border border-brand-100 lg:block" />

      <div className="animate-drift-alt absolute top-[38vh] -left-[22vw] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(79,169,221,0.20),rgba(79,169,221,0)_68%)]" />
      <div className="animate-drift absolute -right-[18vw] bottom-[6vh] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(5,134,204,0.13),rgba(5,134,204,0)_68%)]" />
      <div className="animate-drift-alt absolute bottom-[-14vh] left-[12vw] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(201,228,247,0.55),rgba(201,228,247,0)_70%)]" />
    </div>
  );
}
