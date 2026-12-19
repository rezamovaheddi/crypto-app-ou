import {
  GlobalMarketSection,
  HeroSection,
  TopMoversSection,
} from "@/features/market";
// import { Button } from "@/shared/ui/Buttons"
export default function HomePage() {
  return (
    <>
      <main>
        <HeroSection />
        <TopMoversSection />
        <GlobalMarketSection />
      </main>
    </>
  );
}
