import React from "react";
import gabbyImage from "../assets/gabby.jpg";

const About = () => {
  return (
    <div className="flex flex-col items-center text-center mt-10 px-4">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">About Me</h1>

      <img
        src={gabbyImage}
        alt="Gabby"
        className="w-64 h-64 object-cover rounded-2xl shadow-lg mb-6"
      />

      <h2 className="text-2xl font-semibold text-gray-800 mb-2">
        Kainde Gabriela
      </h2>
      <p className="text-gray-600 mb-6">NIM: 105012310030</p>

      <div className="bg-white shadow-md rounded-xl p-6 text-gray-700 max-w-md w-full">
        <p className="mb-2">
          <span className="font-semibold text-blue-600">Jurusan:</span>{" "}
          Sistem Informasi
        </p>
        <p>
          <span className="font-semibold text-blue-600">About Me:</span>{" "}
          Fun fact — saya bisa tamatkan drakor dalam 1 malam 😆🍿
        </p>
      </div>

    </div>
  );
};

export default About;
