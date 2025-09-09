import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section className="relative bg-gradient-to-b from-blue-600 to-blue-400 text-white overflow-hidden">
        {/* Hero Content */}
        <div className="container mx-auto px-6 py-24 text-center relative z-10">
          <h1 className="text-5xl font-bold mb-4">Build Something Amazing</h1>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            A modern hero section with layered animated waves built using React,
            Vite, and TailwindCSS.
          </p>
          <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-gray-100 transition">
            Get Started
          </button>
        </div>

        {/* Waves */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <div className="relative h-40">
            <div className="wave wave1"></div>
            <div className="wave wave2"></div>
            <div className="wave wave3"></div>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
