import About from "@/components/About";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Work from "@/components/Work";

const Home = () => {
  return (
    <div className="flex flex-col gap-5">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Work />
    </div>
  );
};
export default Home;
