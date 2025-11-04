import Image from "next/image";
import HomeHero from "../components/HomeHero";
import CategoryExplore from "@/components/CategoryExplore";
import PopularProducts from "@/components/PopularProducts";
import SpecialPackage from "@/components/SpecialPackage";
import OurCreation from "@/components/OurCreation";
import BenefitsSection from "@/components/BenefitsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import { ToastContainer } from 'react-toastify';
import Header from "@/components/Header";
import NewsletterAndFooter from "@/components/NewsletterAndFooter";

export default function Home() {
  return (
    <>
    <ToastContainer />
    <Header />
    <HomeHero />
    <CategoryExplore />
    <PopularProducts />
    <SpecialPackage/>
    <OurCreation />
    <BenefitsSection />
    <TestimonialsSection/>
    <NewsletterAndFooter />
    </>
  );
}
