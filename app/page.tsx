import AccuracySection from "@/components/AccuracySection";
import Analyzer from "@/components/Analyzer";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Analyzer />
        <AccuracySection />
        <HowItWorks />
        <ArchitectureDiagram />
        <section id="about" className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
          <h2 className="section-title">About DeepGuard</h2>
          <p className="mt-4 text-slate-300">
            DeepGuard is a research project that combines an EfficientNet-B0 RGB branch with an FFT-based frequency CNN to
            estimate whether a face image is real or AI-generated. Results are probabilistic and should be treated as one
            signal among many, not as proof.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
