import { AboutPreview } from "@/components/sections/AboutPreview";
import { Connect } from "@/components/sections/Connect";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <SelectedWork />
      <Connect />
    </>
  );
}
