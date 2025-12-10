import Head from "next/head";
import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ReferralSection } from "@/components/sections/ReferralSection";

export default function HomePage() {
  const pageTitle = "Everyday OT Australia | Community-based Occupational Therapy";
  const pageDescription =
    "Everyday OT Australia provides community-based occupational therapy for NDIS and privately funded clients across Sydney and broader Australia.";

  return (
    <Layout>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://everydayot.com.au" />
        <meta property="og:image" content="https://everydayot.com.au/og-image.png" />
      </Head>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ReferralSection />
    </Layout>
  );
}
