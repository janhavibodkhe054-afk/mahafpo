import React from "react";

import ProgramsHero from "../components/program/ProgramsHero";
import TrustNumbers from "../components/program/TrustNumbers";
import WorkshopGallery from "../components/program/WorkshopGallery";
import WorkshopLearning from "../components/program/WorkshopLearning";
import WorkshopForWhom from "../components/program/WorkshopForWhom";
import MentorSection from "../components/program/MentorSection";
import TestimonialsSection from "../components/program/TestimonialsSection";
import WorkshopOffer from "../components/program/WorkshopOffer";
import FAQWorkshopDetails from "../components/program/FAQWorkshopDetails";
import FinalCTA from "../components/program/FinalCTA";

const Program = () => {
  return (
    <div>
      <ProgramsHero />
      <TrustNumbers />
      <WorkshopGallery />
      <WorkshopLearning />
      <WorkshopForWhom />
      <MentorSection />
      <TestimonialsSection />
      <WorkshopOffer />
      <FAQWorkshopDetails />
      <FinalCTA />
    </div>
  );
};

export default Program;