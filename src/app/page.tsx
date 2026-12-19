import {
  GlobalMarketSection,
  HeroSection,
  TopMoversSection,
} from "@/features/market";
import { PageBackground } from "@/shared/ui/background/PageBackground";
// import { Button } from "@/shared/ui/Buttons"
export default function HomePage() {
  return (
    <>
      <main>
        <PageBackground />
        <HeroSection />
        <TopMoversSection />
        <GlobalMarketSection />
      </main>
    </>
  );
}
