import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SalesVideo from "@/components/SalesVideo";
import AudiencePathways from "@/components/AudiencePathways";
import Courses from "@/components/Courses";
import EvidenceStories from "@/components/EvidenceStories";
import GoogleReviews from "@/components/GoogleReviews";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BlogPreview from "@/components/BlogPreview";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <AudiencePathways />
      <GoogleReviews />
      <Courses />
      <EvidenceStories />
      <SalesVideo />
      <BlogPreview />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}

