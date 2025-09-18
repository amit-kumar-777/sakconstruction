import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import HeroSection from "./components/HeroSection.jsx";
import AboutUs from "./components/AboutUs.jsx";
import CoreFeature from "./components/CoreFeature.jsx";
import CaseStudy from "./components/CaseStudy.jsx";
import Banner from "./components/Banner.jsx";
import BlogCard from "./components/BlogCard.jsx";
import Footer from "./components/Footer.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="/home" element={<HeroSection />}/>
      <Route path="/about" element={<AboutUs />}/>
      <Route path="/services" element={<CoreFeature />}/>
      <Route path="/cases" element={<CaseStudy />}/>
      <Route path="/places" element={<BlogCard />}/>
      <Route path="/news" element={<Banner />}/>
      <Route path="/contact" element={<Footer />}/>
    </Route>
  )
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
