import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Features1 } from "@/components/features-1";
import { Capabilities } from "@/components/capabilities";
import { Comparison } from "@/components/comparison";
import { FeatureVideo } from "@/components/feature-videos";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeatureVideo name="history" />
        <Features1 />
        <FeatureVideo name="prompts" />
        <Capabilities />
        <FeatureVideo name="branch" />
        <Comparison />
      </main>
      <Footer />
    </>
  );
}
