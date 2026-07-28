import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Brands from "@/components/landing/Brands";
import Categories from "@/components/landing/Categories";
import FeaturedProducts from "@/components/landing/FeaturedProducts";
import WhyUs from "@/components/landing/WhyUs";
import CtaFinal from "@/components/landing/CtaFinal";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Brands />
        <Categories />
        <FeaturedProducts />
        <WhyUs />
        <CtaFinal />
      </main>
      <Footer />
    </>
  );
}
