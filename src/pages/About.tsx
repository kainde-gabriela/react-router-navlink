import React from "react";
import gabbyImage from "../assets/gabby.jpg";

const About = () => {
  return (
    <div className="flex flex-col items-center text-center mt-10 px-4">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">About Me</h1>
      <img
        src={gabbyImage}
        alt="Gabby"
        className="w-64 h-64 object-cover rounded-2xl shadow-lg mb-4"
      />
      <p className="text-lg text-gray-700 max-w-xl leading-relaxed">
  Hai 👋, aku <strong>Gabby</strong>! Saat ini aku sedang belajar 
  <span className="text-blue-600 font-semibold"> React.js </span> dan 
  <span className="text-blue-600 font-semibold"> Tailwind CSS</span> 
  untuk membangun aplikasi web yang interaktif dan modern. 🚀  
  <br /><br />
  Proyek ini — <em>Student Dashboard</em> — adalah hasil eksplorasi aku dalam 
  memahami konsep <strong>React Router</strong>, pengelolaan komponen, 
  dan styling responsif. Semoga dengan latihan ini, aku bisa terus berkembang 
  menjadi seorang <strong>Front-End Developer</strong> yang kreatif 💻🌸
</p>

    </div>
  );
};

export default About;
