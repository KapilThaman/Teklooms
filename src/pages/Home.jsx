import React from "react";
import Hero from "../components/home/Hero";
import Overview from "../components/home/Overview";
import ServicesBento from "../components/home/ServicesBento";
import HowWeWork from "../components/home/HowWeWork";
import AIImpact from "../components/home/AIImpact";
import FAQ from "../components/home/FAQ";
import BookConsultation from "../components/home/BookConsultation";
import Footer from "../components/layout/Footer";

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <Overview />
      <ServicesBento />
      <HowWeWork />
      <AIImpact />
      <FAQ />
      <BookConsultation />
      <Footer />
    </div>
  );
};

export default Home;
