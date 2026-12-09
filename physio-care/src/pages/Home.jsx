
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import ServicesSection from "../components/ServicesSection";

import "../styles/Hero.css";
import "../styles/Home.css";

function Home() {
  return (
    <main>
      <Hero />

      <ServicesSection />
      <Footer/>

    </main>
  );
}

export default Home;
