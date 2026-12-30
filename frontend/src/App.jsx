
import { motion } from "framer-motion";
import {
  Sparkles,
  Gift,
  Lock,
  ArrowDown,
  Heart,
} from "lucide-react";
import { useEffect, useState } from "react";

import Fireworks from "./components/Fireworks";
import Countdown from "./components/Countdown";
import MessageForm from "./components/MessageForm";
import { getMessageCount } from "./services/api";

const COLLECTION_DEADLINE = new Date(
  "2026-12-31T23:59:59.999+05:30"
).getTime();

function App() {
  const [now, setNow] = useState(Date.now());
  const [messageCount, setMessageCount] = useState(null);
  const [messageCountError, setMessageCountError] = useState(false);

useEffect(() => {
  const timer = setInterval(() => {
    setNow(Date.now());
  }, 1000);

  return () => clearInterval(timer);
}, []);

useEffect(() => {
  let active = true;

  const refreshMessageCount = async () => {
    try {
      const count = await getMessageCount();
      if (active) {
        setMessageCount(count);
        setMessageCountError(false);
      }
    } catch (error) {
      console.error("Unable to load message count:", error);
      if (active) setMessageCountError(true);
    }
  };

  refreshMessageCount();
  const timer = setInterval(refreshMessageCount, 30000);

  return () => {
    active = false;
    clearInterval(timer);
  };
}, []);

const collectionOpen = now < COLLECTION_DEADLINE;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080b14] text-[#f8f2e8]">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-amber-400/10 blur-[120px]" />

        <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-blue-500/10 blur-[130px]" />
      </div>

      {/* Fireworks */}
      <Fireworks />

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-7 md:px-16">
        <div className="flex items-center gap-2">
          <Sparkles className="text-[#d6b36a]" size={21} />

          <span className="font-serif text-xl tracking-widest">
            MIDNIGHT MEMORIES
          </span>
        </div>

        <span className="hidden text-xs tracking-[0.3em] text-amber-200/70 sm:block">
          A LITTLE BOX OF MEMORIES
        </span>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex min-h-[85vh] flex-col items-center justify-center px-5 py-16 text-center">

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-6 text-xs tracking-[0.5em] text-[#d6b36a]"
        >
          A NEW CHAPTER BEGINS
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-6xl leading-tight font-medium md:text-9xl"
        >
          Happy New
          <br />

          <span className="italic text-[#d6b36a]">
            Year 2027
          </span>
        </motion.h1>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="my-8"
        >
          <Sparkles size={32} className="text-[#d6b36a]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="max-w-lg text-sm leading-7 text-gray-400 md:text-base"
        >
          A new year, a thousand possibilities, and a little
          bag waiting to be filled with beautiful words,
          memories, wishes and secrets.
        </motion.p>

        {/* Countdown */}
        <Countdown />

        {/* Memory bag */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.06, y: -8 }}
          className="my-12 flex flex-col items-center"
        >
          <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-[#c6a15b]/30 bg-[#c6a15b]/5 shadow-[0_0_70px_rgba(198,161,91,0.15)]">

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Gift
                size={65}
                strokeWidth={1}
                className="text-[#d6b36a]"
              />
            </motion.div>

            <span className="absolute -right-2 -top-2 rounded-full border border-[#d6b36a]/50 bg-[#111827] p-2">
              <Lock size={15} className="text-[#d6b36a]" />
            </span>
          </div>

          <p className="mt-5 text-xs tracking-[0.3em] text-amber-200/70">
            YOUR MEMORY BAG
          </p>
          <p
            aria-live="polite"
            className="mt-3 text-xs text-gray-400"
          >
            {messageCountError
              ? "Message count unavailable"
              : messageCount === null
                ? "Loading message count..."
                : `${messageCount} ${messageCount === 1 ? "message" : "messages"} in the memory bag`}
          </p>
        </motion.div>

        {/* Collection status */}
        <div className="mb-7">
          <span
            className={`border px-5 py-2 text-[10px] tracking-[0.2em] ${
              collectionOpen
                ? "border-emerald-400/30 text-emerald-300"
                : "border-red-400/30 text-red-300"
            }`}
          >
            {collectionOpen
              ? "● MESSAGE COLLECTION OPEN"
              : "● MESSAGE COLLECTION CLOSED"}
          </span>
        </div>

        {/* Message button */}
        <motion.a
          href="#message"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="flex items-center gap-3 border border-[#c6a15b] px-8 py-4 text-xs tracking-[0.2em] text-[#d6b36a] transition hover:bg-[#c6a15b] hover:text-black"
        >
          <Gift size={17} />
          LEAVE A LITTLE MESSAGE
        </motion.a>

        <div className="mt-8 flex items-center gap-2 text-xs text-gray-500">
          <Lock size={13} />
          Some memories are worth waiting for.
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-14 text-[#d6b36a]/60"
        >
          <ArrowDown size={20} />
        </motion.div>
      </section>

      {/* Message section placeholder */}
     <section
  id="message"
  className="relative z-10 border-t border-[#c6a15b]/10"
>
  {collectionOpen ? (
    <MessageForm />
  ) : (
    <div className="px-6 py-24 text-center">
      <Lock
        size={35}
        className="mx-auto mb-5 text-[#d6b36a]"
      />

      <h2 className="font-serif text-4xl text-[#e9c77e]">
        The memory bag is sealed.
      </h2>

      <p className="mt-4 text-sm text-gray-400">
        Thank you for making this little collection special.
      </p>
    </div>
  )}
</section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-6 text-center text-xs tracking-widest text-gray-600">
        MADE WITH LOVE · NEW YEAR 2027
      </footer>

    </main>
  );
}

export default App;
