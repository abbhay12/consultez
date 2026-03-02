import AboutHero from "../components/AboutHero";
import  AboutSections from "../components/AboutSections";
import  ServicesSections from "../components/ServicesSections";
import GrowthSections from "../components/GrowthSections";
import   ProcessSection from "../components/ProcessSection";
import TeamSection from "../components/TeamSection";
import TestimonialTwo from "../components/TestimonialTwo";
import ContactSection from "../components/ContactSection";
import BlogSection from "../components/BlogSection";
import FooterNewsletter from "../components/FooterNewsletter";
function About() {
 return (
        <>
            <AboutHero />
            <AboutSections />
            <ServicesSections />
            <GrowthSections />
            <ProcessSection />
            <TeamSection />
            <TestimonialTwo />
            <ContactSection />
            <BlogSection />
            <FooterNewsletter />
           
        </>
    )
}

export default About;