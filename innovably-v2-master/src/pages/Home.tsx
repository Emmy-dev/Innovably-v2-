import Contact from "../components/Contact/index";
import Hero from "../components/Hero";
import DigitalTransformation from "../components/home/DigitalTransformation";
import Features from "../components/home/Features";
import ImpactAreas from "../components/home/ImpactAreas";
import Overview from "../components/home/Overview";
// import WhyInnovably from "../components/home/WhyInnovably";iwn

const Home = () => {
  return (
    <>
      <Hero />
      <Overview />
      <ImpactAreas />
      <DigitalTransformation />
      <Features />
      {/* <WhyInnovably /> */}
      <Contact />
    </>
  );
};

export default Home;
