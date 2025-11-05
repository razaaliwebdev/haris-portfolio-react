// components/Hero.jsx
import React from "react";
import Badge from "../utility/Badge";
import { Zap } from "lucide-react";

const Hero = () => {
  // Smooth scroll to section
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="md:h-[65vh] w-full flex justify-center">
      <div className="py-16 flex items-center flex-col text-center">
        <Badge icon={Zap} title="I build things for the web." />

        <h1 className="md:text-7xl text-3xl font-bold my-4 md:my-6 text-text">
          Hi, I'm Haris Mujahid
        </h1>

        <p className="text-muted md:max-w-2xl px-4 text-sm md:text-lg mx-auto">
          Full Stack Engineer & UI Magician with 2 years of experience as a{" "}
          <span className="font-semibold text-primary">Graphic Designer</span>{" "}
          at <span className="font-semibold text-primary">Digital Mandee</span>.
          I craft engaging, high-performance web experiences that blend
          creativity with clean, scalable code.
        </p>

        {/* BUTTONS – FIXED & SMOOTH */}
        <div className="btns flex gap-4 my-8">
          <button
            onClick={() => scrollTo("projects")}
            className="px-6 py-2.5 rounded-full cursor-pointer bg-primary text-white font-medium border border-primary hover:bg-secondary hover:text-primary transition-all duration-300 ease-in-out shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            View My Work
          </button>

          <button
            onClick={() => scrollTo("contact")}
            className="px-6 py-2.5 cursor-pointer rounded-full bg-transparent text-primary font-medium border border-primary hover:bg-primary hover:text-white transition-all duration-300 ease-in-out shadow-md hover:shadow-lg"
          >
            Let's Talk
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
