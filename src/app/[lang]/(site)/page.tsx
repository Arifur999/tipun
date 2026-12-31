import type { Metadata } from "next";
import "@/styles/tipun-home.css";
import { Area } from "@/components/modules/Home/Area";
import { Developers } from "@/components/modules/Home/Developers";
import { FollowUp } from "@/components/modules/Home/FollowUp";
import { Hero } from "@/components/modules/Home/Hero";
import { Notebook } from "@/components/modules/Home/Notebook";
import { Overview } from "@/components/modules/Home/Overview";
import { Questions } from "@/components/modules/Home/Questions";
import { Rates } from "@/components/modules/Home/Rates";
import { Safety } from "@/components/modules/Home/Safety";
import { Start } from "@/components/modules/Home/Start";
import { Uses } from "@/components/modules/Home/Uses";
import { getLang } from "@/lib/copy";
import { pageAddresses } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  return { alternates: pageAddresses(await getLang(), "/") };
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Overview />
      <Notebook />
      <FollowUp />
      <Uses />
      <Area />
      <Developers />
      <Rates />
      <Safety />
      <Questions />
      <Start />
    </>
  );
}
