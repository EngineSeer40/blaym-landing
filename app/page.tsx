import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Features1 } from "@/components/features-1";
import { Capabilities } from "@/components/capabilities";
import { Comparison } from "@/components/comparison";
import { DemoVideo } from "@/components/demo-video";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features1 />
        <DemoVideo />
        <Capabilities />
        <Comparison />
      </main>
      <Footer />
    </>
  );
}
