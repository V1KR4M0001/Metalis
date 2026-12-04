import { useEffect, useState } from "react";

const LoadingScreen = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-black animate-[loaderExit_0.8s_ease_2.2s_forwards]">

      {/* Ambient Glow */}
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/10 blur-[100px]" />

      <div className="relative flex w-[92%] max-w-[850px] flex-col items-center">

        {/* Logo Reveal */}
        <div className="relative w-full animate-[logoReveal_1.5s_ease-out_forwards]">

          <img
            src="/metalis-logo-new.png"
            alt="METALIS"
            className="w-full object-contain brightness-110"
          />

          {/* Golden Light Sweep */}
          <div className="pointer-events-none absolute inset-0 -translate-x-[120%] bg-gradient-to-r from-transparent via-amber-200/60 to-transparent mix-blend-screen animate-[goldSweep_1.5s_ease-in-out_0.5s_forwards]" />

        </div>

        {/* Loading Progress */}
        <div className="mt-9 h-[2px] w-[45%] overflow-hidden bg-neutral-800">

          <div className="h-full w-0 bg-gradient-to-r from-yellow-700 via-yellow-300 to-white shadow-[0_0_15px_#d4a847] animate-[progressLoad_2.2s_ease_forwards]" />

        </div>

        {/* Caption */}
        <p className="mt-5 text-[9px] font-medium uppercase tracking-[5px] text-amber-400 opacity-0 animate-[captionReveal_0.8s_ease_1.2s_forwards]">
          Crafting The Future
        </p>

      </div>
    </div>
  );
};

export default LoadingScreen;