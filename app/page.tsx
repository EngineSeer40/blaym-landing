import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Features1 } from "@/components/features-1";
import { Capabilities } from "@/components/capabilities";
import { Closing } from "@/components/closing";
import { FeatureVideo } from "@/components/feature-videos";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features1 />
        <FeatureVideo name="history" />
        <FeatureVideo name="prompts" />
        <FeatureVideo name="branch" />
        <Capabilities />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
