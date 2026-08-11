import { About } from "@/components/site/About";
import { BackgroundField } from "@/components/site/BackgroundField";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { HelpCards } from "@/components/site/HelpCards";
import { Hero } from "@/components/site/Hero";
import { HowIWork } from "@/components/site/HowIWork";
import { Philosophy } from "@/components/site/Philosophy";
import { Works } from "@/components/site/Works";

/**
 * メッセージ → 仕事の姿勢 → 相談できること → 何者か → 実績 → 思想 → 相談。
 * 「どういう考え方で仕事をする人なのか」を理解したあとに実績を見る順番にしている。
 */
export default function Home() {
  return (
    <>
      <BackgroundField />
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <HowIWork />
        <HelpCards />
        <About />
        <Works />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
