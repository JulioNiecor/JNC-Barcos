import { useState, useEffect } from "react";
import { isInitialLoad } from "@/lib/introState";
import boat1 from "@/assets/boat-1.webp";
import boat2 from "@/assets/boat-2.webp";
import boat3 from "@/assets/boat-3.webp";
import boat4 from "@/assets/boat-4.webp";
import boat5 from "@/assets/boat-5.webp";
import boat6 from "@/assets/boat-6.webp";

const images = [boat1, boat2, boat3, boat4, boat5, boat6];

export function IntroLoader() {
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    const isHome = window.location.pathname === "/";
    const seen = sessionStorage.getItem("introSeen");
    if (!isInitialLoad) return false;
    if (isHome) return true;
    return !seen;
  });
  const [phase, setPhase] = useState<"init" | "running" | "exiting">("init");
  const [progress, setProgress] = useState(0);
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const tInit = setTimeout(() => {
      setPhase("running");
    }, 50);

    const intervalProgress = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) return 100;
        return p + 1;
      });
    }, 45);

    const intervalImage = setInterval(() => {
      setImgIndex((i) => {
        if (i >= images.length - 1) return i;
        return i + 1;
      });
    }, 750);

    return () => {
      clearTimeout(tInit);
      clearInterval(intervalProgress);
      clearInterval(intervalImage);
    };
  }, []);

  useEffect(() => {
    if (progress === 100 && phase === "running") {
      setTimeout(() => {
        setPhase("exiting");
        setTimeout(() => {
          setIsVisible(false);
          sessionStorage.setItem("introSeen", "true");
        }, 1000);
      }, 500);
    }
  }, [progress, phase]);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[60] flex items-center justify-center bg-sand transition-opacity duration-[1000ms] ease-in-out ${
        phase === "exiting" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="w-[85vw] max-w-md flex flex-col">
        {/* HEADER: Texto estático, solo fade out al salir */}
        <div
          className={`flex justify-between items-end pb-4 font-mono text-xs md:text-sm tracking-widest text-navy uppercase transition-opacity duration-500 ${
            phase === "exiting" ? "opacity-0" : "opacity-100"
          }`}
        >
          <div>Marenostro Charter</div>
          <div>{progress}</div>
        </div>

        {/* CONTENEDOR DE IMÁGENES (Efecto Telón interno) */}
        <div className="relative w-full aspect-[4/5] overflow-hidden">
          <div
            className={`absolute inset-0 transition-transform duration-[1000ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
              phase === "init"
                ? "translate-y-full"
                : phase === "exiting"
                  ? "-translate-y-full"
                  : "translate-y-0"
            }`}
          >
            {images.map((src, idx) => (
              <img
                key={src}
                src={src}
                alt=""
                fetchPriority={idx === 0 ? "high" : "auto"}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-0 ${
                  idx === imgIndex ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
