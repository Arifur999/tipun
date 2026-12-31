import type { Metadata } from "next";
import "@/styles/tipun-home.css";
import { Hero } from "@/components/modules/Home/Hero";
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
    </>
  );
}
