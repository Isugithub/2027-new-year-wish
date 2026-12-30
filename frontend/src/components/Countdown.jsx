
import { useEffect, useState } from "react";

const NEW_YEAR_DATE = new Date(
  "2027-01-01T00:00:00+05:30"
).getTime();

function calculateTime() {
  const difference = Math.max(
    0,
    NEW_YEAR_DATE - Date.now()
  );

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    ),
    minutes: Math.floor(
      (difference / (1000 * 60)) % 60
    ),
    seconds: Math.floor(
      (difference / 1000) % 60
    ),
    finished: difference === 0,
  };
}

export default function Countdown() {
  const [time, setTime] = useState(calculateTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "DAYS", value: time.days },
    { label: "HOURS", value: time.hours },
    { label: "MINUTES", value: time.minutes },
    { label: "SECONDS", value: time.seconds },
  ];

  return (
    <div className="mt-10">
      <p className="mb-5 text-center text-xs tracking-[0.35em] text-[#d6b36a]">
        THE COUNTDOWN TO A NEW BEGINNING
      </p>

      {time.finished ? (
        <p className="text-center font-serif text-3xl text-[#e9c77e]">
          Welcome, 2027 ✨
        </p>
      ) : (
        <div className="flex justify-center gap-3 sm:gap-6">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex min-w-[65px] flex-col items-center border border-[#c6a15b]/25 bg-white/[0.03] px-3 py-4 sm:min-w-[90px] sm:px-5"
            >
              <span className="font-serif text-3xl text-[#e9c77e] sm:text-4xl">
                {String(unit.value).padStart(2, "0")}
              </span>

              <span className="mt-2 text-[9px] tracking-[0.2em] text-gray-500">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}

      <p className="mt-4 text-center text-[10px] tracking-widest text-gray-600">
        SRI LANKAN TIME · UTC+05:30
      </p>
    </div>
  );
}
