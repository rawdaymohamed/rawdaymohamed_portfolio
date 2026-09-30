import About from "@/components/About";
// import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Work from "@/components/Work";

const Home = () => {
  return (
    <div className="flex flex-col gap-20 bg-white text-gray-800 dark:bg-dark-theme dark:text-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Work />
      {/* <Contact /> */}
      <Footer />
    </div>
  );
};
export default Home;
