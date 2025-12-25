"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

type Snowflake = {
  left: number;
  top: number;
  fontSize: number;
  animationDelay: number;
  animationDuration: number;
};

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isRevealed, setIsRevealed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);
  const [giftCardLink, setGiftCardLink] = useState<string>("");

  // Generate snowflakes only on client to avoid hydration mismatch and purity issues
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Intentional: generate random values only on client to avoid hydration mismatch
    setSnowflakes(
      Array.from({ length: 50 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 20,
        fontSize: Math.random() * 10 + 10,
        animationDelay: Math.random() * 5,
        animationDuration: Math.random() * 10 + 10,
      })),
    );
    setMounted(true);
  }, []);

  const handleGiftClick = () => {
    if (!isRevealed) {
      setShowModal(true);
      setCode("");
      setError("");
    }
  };

  const handleCodeChange = (value: string) => {
    const upperValue = value.toUpperCase().slice(0, 6);
    setCode(upperValue);
    setError("");
  };

  const handleSubmit = async () => {
    if (code.length !== 6) {
      setError("Code must be 6 letters");
      return;
    }

    try {
      const response = await fetch("/api/validate-code", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setGiftCardLink(data.giftCardLink);
        setShowModal(false);
        setIsRevealed(true);
      } else {
        setError(data.error || "Špatný kód. Zkus to znovu!");
        setCode("");
      }
    } catch (err) {
      console.error("Error validating code:", err);
      setError("Něco se pokazilo. Zkus to znovu!");
      setCode("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && code.length === 6) {
      handleSubmit();
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-red-900 via-green-900 to-red-950 font-sans">
      {/* Snowflakes */}
      <div className="pointer-events-none absolute inset-0">
        {mounted &&
          snowflakes.map((flake, i) => (
            <div
              key={i}
              className="absolute animate-fall text-white opacity-70"
              style={{
                left: `${flake.left}%`,
                top: `-${flake.top}%`,
                fontSize: `${flake.fontSize}px`,
                animationDelay: `${flake.animationDelay}s`,
                animationDuration: `${flake.animationDuration}s`,
              }}
            >
              ❄
            </div>
          ))}
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center gap-8">
        {!isRevealed ? (
          <>
            <h1 className="animate-pulse text-4xl font-bold text-white drop-shadow-lg sm:text-5xl">
              🎄 Vánoční dáreček 🎄
            </h1>
            <button
              onClick={handleGiftClick}
              className="group relative cursor-pointer transition-transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-yellow-400"
              aria-label="Open gift"
            >
              <div className="animate-bounce text-9xl drop-shadow-2xl transition-transform group-hover:rotate-12">
                🎁
              </div>
              <div className="mt-4 text-center text-lg font-semibold text-white drop-shadow">
                Klikni pro otevření!
              </div>
            </button>
          </>
        ) : (
          <div className="animate-fadeIn flex flex-col items-center gap-6 text-center">
            <div className="text-8xl">🎊</div>
            <h2 className="text-5xl font-bold text-yellow-300 drop-shadow-lg">
              Hurá!
            </h2>
            <div className="max-w-md rounded-2xl bg-white/90 p-8 shadow-2xl">
              <h3 className="mb-4 text-2xl font-bold text-green-800">
                Dárek pro maminku a pro tatínka
              </h3>
              <a
                href="https://www.oneplay.cz/faq/60-kupony/103-jak-pouzit-oneplay-kupon"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg bg-gradient-to-r from-red-500 to-green-500 p-6 transition-transform hover:scale-105"
              >
                <p className="text-3xl font-bold text-white">1000 Kč</p>
                <p className="text-sm text-white/90">
                  Oneplay kupón: {giftCardLink}
                </p>
              </a>
              <p className="text-gray-700">Veselé Vánoce! 🎅</p>
            </div>
          </div>
        )}
      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="animate-scaleIn mx-4 w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
            <h2 className="mb-6 text-center text-2xl font-bold text-green-800">
              🎅 Zadej tajný kód 🎅
            </h2>
            <p className="mb-6 text-center text-gray-600">
              Enter the 6-letter code to reveal your gift
            </p>
            <input
              type="text"
              value={code}
              onChange={(e) => handleCodeChange(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="******"
              maxLength={6}
              autoFocus
              className={cn(
                "mb-2 w-full rounded-lg border-2 px-4 py-3 text-center text-2xl font-bold uppercase tracking-widest transition-colors focus:outline-none focus:ring-4",
                error
                  ? "border-red-500 bg-red-50 focus:ring-red-300"
                  : "border-green-500 bg-green-50 focus:ring-green-300",
              )}
            />
            {error && (
              <p className="mb-4 text-center text-sm font-semibold text-red-600">
                {error}
              </p>
            )}
            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 rounded-lg border-2 border-gray-300 px-4 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={code.length !== 6}
                className={cn(
                  "flex-1 rounded-lg px-4 py-3 font-semibold text-white transition-colors",
                  code.length === 6
                    ? "bg-green-600 hover:bg-green-700"
                    : "cursor-not-allowed bg-gray-400",
                )}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
