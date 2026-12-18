import type { Metadata } from "next";
import ogImage from "@/assets/images/horizon-glow.jpg";
import AboutHeader from "@/components/about/AboutHeader";
import AboutHero from "@/components/about/AboutHero";
import Closing from "@/components/about/Closing";
import Founders from "@/components/about/Founders";
import Mission from "@/components/about/Mission";
import Reveal from "@/components/about/Reveal";
import Story from "@/components/about/Story";
import WhatWeDo from "@/components/about/WhatWeDo";
import Where from "@/components/about/Where";
import WhoWeAre from "@/components/about/WhoWeAre";
import shared from "@/components/about/shared.module.css";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "About Inner Sky Labs · Physical AI you can trust",
  description:
    "Inner Sky Labs builds perception, action and safety models for physical AI, with Kavach checking every action before a machine moves. Founded in 2015 in Mumbai by the team behind Miko.",
  openGraph: {
    title: "About Inner Sky Labs",
    description:
      "Machines that live safely among people. Meet the team building the perception, action and safety models behind physical AI.",
    images: { url: ogImage.src, width: ogImage.width, height: ogImage.height },
  },
};

export default function About() {
  return (
    <div className={shared.page}>
      <AboutHeader />
      <main>
        <AboutHero />
        <WhoWeAre />
        <WhatWeDo />
        <Mission />
        <Story />
        <Founders />
        <Where />
        <Closing />
      </main>
      <Footer />
      <Reveal />
    </div>
  );
}
