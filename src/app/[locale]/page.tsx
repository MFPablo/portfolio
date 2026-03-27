import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { TechStack } from "@/components/tech-stack";
import { Portfolio } from "@/components/portfolio";
import { Contact } from "@/components/contact";
import {
  Particles,
  CustomCursor,
} from "@/components/dynamic-client-components";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Particles count={25} />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <TechStack />
        <Portfolio />
        <Contact />
      </main>
    </>
  );
}
