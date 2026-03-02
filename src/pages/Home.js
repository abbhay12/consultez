import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import MissionVision from "../components/MissionVision";
import GrowthSection from "../components/GrowthSection";
import HowItWorks from "../components/HowItWorks";
import CaseStudy from "../components/CaseStudy";
import BusinessStrategy from "../components/BusinessStrategy";
import Team from "../components/Team";
import FAQ from  "../components/FAQ"; 
import TestimonialSlider from "../components/TestimonialSlider";
import NewsBlogs from "../components/NewsBlogs";
import Footer from "../components/Footer";

function Home() {

    return (
        <>
            {/* <Navbar />   */}
             <Hero />
             {/* other sections */}
            
             <AboutSection />
             {/* Hero section */}
               {/* Other sections */}
      <ServicesSection />
      <MissionVision />
       <GrowthSection />
        <HowItWorks />
        <CaseStudy />
        <BusinessStrategy />
        <Team />
        <FAQ />
        <TestimonialSlider />
        <NewsBlogs />
        <Footer />
             
        </>
    )
}

export default Home;