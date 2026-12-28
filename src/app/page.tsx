import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollProgress from '@/components/layout/ScrollProgress';
import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ContactSection from '@/components/sections/ContactSection';

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DamixB",
  url: "https://damixb.github.io",
  email: "damixb.apps@proton.me",
  sameAs: ["https://github.com/DamixB"],
  description:
    "Niezależne aplikacje desktopowe, narzędzia webowe i strony internetowe.",
};

export default function Home() {
  return (
    <div className="home-theme-wrapper flex-1 flex flex-col w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1" id="main-content">
        <HeroSection />
        <div className="section-divider" />
        <ProjectsSection />
        <div className="section-divider" />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
