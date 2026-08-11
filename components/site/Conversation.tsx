import { Reveal } from "@/components/ui/Reveal";

type Line = {
  from: "client" | "tonaribito";
  text: string;
};

const lines: Line[] = [
  { from: "client", text: "Webサイトを作りたいんです。" },
  { from: "tonaribito", text: "なぜ、Webサイトを作りたいと思ったんですか？" },
  { from: "client", text: "うーん、そこまで考えていませんでした。" },
  { from: "tonaribito", text: "誰に届けたいですか？" },
  { from: "client", text: "伝えたいことは、たしかにあります。" },
  { from: "tonaribito", text: "本当にWebサイトが必要でしょうか？" },
];

/**
 * 相談のはじまりの空気を、そのまま見せる部分。
 * このあとに続く整理されたステップと対になるので、余白と形をはっきり変えている。
 */
export function Conversation() {
  return (
    <div className="glass rounded-panel px-5 py-8 sm:px-10 sm:py-12">
      <p className="font-en text-[0.68rem] tracking-[0.2em] text-ink-muted uppercase">
        Conversation
      </p>
      <ul className="mt-7 space-y-4 sm:space-y-5">
        {lines.map((line, index) => {
          const isTonaribito = line.from === "tonaribito";
          return (
            <Reveal
              as="li"
              key={line.text}
              delay={index * 70}
              className={`flex ${isTonaribito ? "justify-end" : "justify-start"}`}
            >
              <div className={`max-w-[min(30rem,88%)] ${isTonaribito ? "text-right" : ""}`}>
                <p
                  className={`text-[0.7rem] tracking-[0.08em] ${
                    isTonaribito ? "text-brand-700" : "text-ink-muted"
                  }`}
                >
                  {isTonaribito ? "tonaribito" : "相談する人"}
                </p>
                <p
                  className={`mt-1.5 inline-block px-5 py-3.5 text-left text-[0.98rem] leading-[1.85] sm:text-[1.02rem] ${
                    isTonaribito
                      ? "rounded-[1.5rem] rounded-br-md bg-brand-700 text-white shadow-soft"
                      : "rounded-[1.5rem] rounded-bl-md border border-white/80 bg-white text-ink shadow-soft"
                  }`}
                >
                  {line.text}
                </p>
              </div>
            </Reveal>
          );
        })}
      </ul>
      <Reveal delay={480}>
        <p className="mt-8 border-t border-line/80 pt-7 text-[0.98rem] leading-[2] text-ink-soft">
          答えを急がずに、まず話を聞きます。
          <br className="hidden sm:block" />
          そのうえで、聞いたことを整理して、次のように進めます。
        </p>
      </Reveal>
    </div>
  );
}
