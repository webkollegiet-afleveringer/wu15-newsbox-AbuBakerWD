import React, { useState } from "react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from 'framer-motion';
import "./continuebox.css";
import Onboarding1 from '../assets/Onboarding1.png';
import Onboarding2 from '../assets/Onboarding2.png';
import Onboarding3 from '../assets/Onboarding3.png';


const slides = [
  {
    title: "Stay Connected, Everywhere. Anytime",
    description:
      "Welcome to Newsify, your ultimate destination for breaking news, exclusive stories, and tailored content.",
    image: Onboarding1,
  },
  {
    title: "Become a Savvy a Global Citizen.",
    description:
      "Discover tailored news that aligns with your interests and preferences. Your personalized news journey awaits!",
    image: Onboarding2,
  },
  {
    title: "Enhance your News Journey Now!",
    description:
      "Be part of our dynamic community and contribute your insights and participate in enriching conversations.",
    image: Onboarding3,
  },
];



export default function OnboardingSlider({ onFinish }) {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    if (index < slides.length - 1) {
      setIndex(index + 1);
    } else if (onFinish) {
      onFinish();
    }
  };

  const skipSlides = () => {
    setIndex(slides.length - 1);
  };

  return (
    <div className="container">
      <div className="card">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
          >
            <img src={slides[index].image} alt={slides[index].title} className="image" />
            <h1 className="title">
              {slides[index].title}
            </h1>

            <p className="description">
              {slides[index].description}
            </p>
          </motion.div>
        </AnimatePresence>

        
        <div className="dots">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`dot ${i === index ? "active" : ""}`}
            />
          ))}
        </div>

        
        <div className="button-row">
          <Button
            variant="outline"
            className="btn"
            onClick={skipSlides}
          >
            Skip
          </Button>

          <Button
            className="btn"
            onClick={nextSlide}
          >
            {index === slides.length - 1 ? "Finish" : "Continue"}
          </Button>
        </div>
      </div>
    </div>
  );
}
