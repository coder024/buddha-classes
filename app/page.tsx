import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Batches from "@/components/Batches";
import ExamGuide from "@/components/ExamGuide";
import Mentors from "@/components/Mentors";
import Quiz from "@/components/Quiz";
import Gallery from "@/components/Gallery";
import AdmissionForm from "@/components/AdmissionForm";
import Footer, { Location, FloatingWhatsApp } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <Batches />
        <ExamGuide />
        <Mentors />
        <Quiz />
        <Gallery />
        <AdmissionForm />
        <Location />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
