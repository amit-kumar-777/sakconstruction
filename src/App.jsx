import AboutUs from "./components/AboutUs";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import CoreFeature from "./components/CoreFeature";
import CaseStudy from "./components/CaseStudy";
import Banner from "./components/Banner";
import StaticNumCard from "./components/StaticNumCard";
import BlogCard from "./components/BlogCard";
import Footer from "./components/Footer";
import Profile from "../src/assets/About Icons/wall icon.png";





function App() {
  return (
    <>
      <Header />
      <HeroSection />
      <AboutUs/>
      <CoreFeature/>
      <CaseStudy/>
      <Banner/>
      <StaticNumCard />
      <BlogCard 
      name='ROSALINE D.WILLIAM'
      title='Sales Manager'
      image={Profile}
      description="Lorem ipsum sit amet consectetur adipisicing elit. Sapiente saepe sint architecto officiis blanditiis cupiditate harum provident cum quaerat repudiandae, sit molestiae laudantium cumque quis sed, ratione et suscipit. Iusto Lorem ipsum sit amet consectetur adipisicing elit. Sapiente saepe sint architecto officiis blanditiis cupiditate harum provident cum quaerat repudiandae, sit molestiae laudantium cumque quis sed, ratione et suscipit. Iusto"
      />
      <Footer/>
    </>
  );
}

export default App;
