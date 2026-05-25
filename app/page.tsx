import { Hero } from "./_components/Hero";
import { Marquee } from "./_components/Marquee";
import { Mission } from "./_components/Mission";
import { Programs } from "./_components/Programs";
import { HomeCta } from "./_components/HomeCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Mission />
      <Programs />
      <HomeCta />
    </>
  );
}
