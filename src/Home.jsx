import Hero from "./components/Hero";
import KeyBenefits from "./components/KeyBenefits";
import HowItWorks from "./components/HowItWorks";
import SocialProof from "./components/SocialProof";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import CTAFooter from "./components/CTAFooter";

export default function App() {
  return (
    <>
      <Hero />
      <KeyBenefits />
      <HowItWorks />
      <SocialProof/>
      <Pricing />
      <FAQ />
     <CTAFooter />
    </>
  );
}
