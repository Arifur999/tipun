import type { Metadata } from "next";
import "@/styles/tipun-home.css";
import { FollowUp } from "@/components/modules/Home/FollowUp";
import { Hero } from "@/components/modules/Home/Hero";
import { Notebook } from "@/components/modules/Home/Notebook";
import { Overview } from "@/components/modules/Home/Overview";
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
    </>
  );
}
