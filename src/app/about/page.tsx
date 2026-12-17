import type { Metadata } from "next";
import About from "@/components/About";
import Stack from "@/components/Stack";
import Security from "@/components/Security";
import Infrastructure from "@/components/Infrastructure";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main className="pt-24">
      <About />
      <Stack />
      <Security />
      <Infrastructure />
    </main>
  );
}
