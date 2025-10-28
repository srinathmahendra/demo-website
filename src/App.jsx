import React from "react";
import Header from "./Header/Header";
import Herosection from "./Herosection/Herosection"
import Examination from "./Examinationsection/ExaminationSection"
import CardCarousel from "./Cardcarousel/CardCarousel"
import StatsSection from "./Statesection/StatsSection"
import FaqSection from "./Faqsection/FaqSection";
import SubscribeSection from "./Subscribe/SubscribeSection";
import FooterSection from "./Footer/FooterSection";

function App() {
  return (
    <>
      <Header />
      <Herosection/>
      <Examination/>
      <CardCarousel/>
      <StatsSection/>
      <FaqSection/>
      <SubscribeSection/>
      <FooterSection/>
    </>
  );
}

export default App;
