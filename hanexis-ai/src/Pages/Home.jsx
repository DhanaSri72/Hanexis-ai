import React from "react";

import Hero from "../components/Hero";
import TrustedCompanies from "../components/TrustedCompanies";
import ProblemSection from "../components/ProblemSection";
import Services from "../components/Services";
import VoiceBot from "../components/VoiceBot";
import WhatsappAutomation from "../components/WhatsappAutomation";
import EmailAutomation from "../components/EmailAutomation";
import Cta from "../components/Cta";

const Home = () => {
  return (
    <>
      <Hero />
      <TrustedCompanies />
      <ProblemSection />
      <Services />
      <VoiceBot />
      <WhatsappAutomation />
      <EmailAutomation />
      <Cta />
    </>
  );
};

export default Home;