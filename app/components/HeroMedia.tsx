"use client";
import { useEffect, useRef, useState } from "react";

export default function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState<0 | 1>(0);

  useEffect(() => {
    if (active === 1) {
      const timer = setTimeout(() => setActive(0), 5000);
      return () => clearTimeout(timer);
    }
    const video = videoRef.current;
    if (!video) return;
    // React doesn't render `muted` into SSR HTML, so mobile browsers block autoplay as unmuted.
    video.muted = true;
    video.play().catch(() => {});
  }, [active]);

  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden">
      <div
        className="flex h-full w-[200%] transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(${active === 0 ? "0%" : "-50%"})` }}
      >
        <video
          ref={videoRef}
          className="h-full w-1/2 object-cover brightness-150 saturate-125"
          src="/bgvideo-herosection.mp4"
          autoPlay
          muted
          playsInline
          onEnded={() =>
            window.matchMedia("(min-width: 640px)").matches ? setActive(1) : videoRef.current?.play()
          }
        />
        <img
          src="/hero-image.jpeg"
          alt="AB Narrow Fabrics — manufacturer of premium lanyard rolls"
          className="hidden h-full w-1/2 object-cover sm:block"
        />
      </div>
    </div>
  );
}
