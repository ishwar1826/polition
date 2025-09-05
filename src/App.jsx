import { useEffect } from "react";
import {
  Target,
  Users,
  HandHeart,
  Sprout,
  Search,
  ArrowUpRight,
  Menu,
} from "lucide-react";
// import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import "./App.css";

function App() {
  useEffect(() => {
    // Smooth scroll for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    const handler = (e) => {
      const href = e.currentTarget.getAttribute("href");
      const el = document.querySelector(href);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    links.forEach((l) => l.addEventListener("click", handler));
    return () => links.forEach((l) => l.removeEventListener("click", handler));
  }, []);
  return (
    <div className="min-h-screen bg-[#1e2128] text-white">
      <Navbar />
      <Hero />
     <Features />
       <About />
        {/*
      <Footer />
      <BackToTop /> */}
    </div>
  );
}

export default App;
