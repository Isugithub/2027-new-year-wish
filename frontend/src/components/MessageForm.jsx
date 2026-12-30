
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Send,
  CheckCircle,
  Feather,
  Lock,
  User,
} from "lucide-react";
import { saveMessage } from "../services/api";

export default function MessageForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [loading, setLoading] = useState(false);
  const [folding, setFolding] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const MAX_LENGTH = 1000;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!anonymous && !name.trim()) {
      setError("Please enter your name or choose anonymous mode.");
      return;
    }

    if (message.trim().length < 10) {
      setError("Your message should contain at least 10 characters.");
      return;
    }

    try {
      setLoading(true);

      await saveMessage({
        name: anonymous ? "" : name.trim(),
        message: message.trim(),
        anonymous,
      });

      setLoading(false);
      setFolding(true);

      // Show the paper-folding animation
      setTimeout(() => {
        setFolding(false);
        setSuccess(true);
      }, 1800);

    } catch (err) {
      setLoading(false);
      setError(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    }
  };

  return (
    <section className="mx-auto w-full max-w-2xl px-5 py-16">

      <AnimatePresence mode="wait">

        {success ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-12 text-center"
          >
            <CheckCircle
              size={55}
              className="mx-auto mb-6 text-[#d6b36a]"
            />

            <h2 className="font-serif text-4xl text-[#e9c77e]">
              Your letter is safe!
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-400">
              Your little words have found their place
              inside the Midnight Memory Bag.
            </p>

            <p className="mt-4 text-xs tracking-widest text-[#d6b36a]">
              SEE YOU ON NEW YEAR'S DAY ❤️
            </p>
          </motion.div>

        ) : folding ? (
          <motion.div
            key="folding"
            initial={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
            animate={{
              opacity: 0,
              scale: 0.15,
              rotateX: 180,
              y: -150,
            }}
            transition={{ duration: 1.8 }}
            className="mx-auto flex min-h-64 max-w-md flex-col items-center justify-center rounded-sm bg-[#f1e5c9] p-8 text-center text-[#332b20] shadow-2xl"
          >
            <Heart size={30} className="mb-4 text-[#ad8950]" />

            <p className="font-serif text-2xl">
              A little piece of you...
            </p>

            <p className="mt-3 text-sm">
              Finding its place in the bag.
            </p>
          </motion.div>

        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="border border-[#c6a15b]/30 bg-[#101522] p-6 shadow-[0_0_60px_rgba(198,161,91,0.05)] sm:p-10"
          >

            <div className="mb-8 text-center">
              <Feather
                size={28}
                className="mx-auto mb-4 text-[#d6b36a]"
              />

              <h2 className="font-serif text-4xl text-[#e9c77e]">
                Dear Friend...
              </h2>

              <p className="mt-3 text-sm text-gray-400">
                Leave a little piece of your heart here.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="mb-2 block text-xs tracking-widest text-[#d6b36a]">
                  YOUR NAME
                </label>

                <div className="relative">
                  <User
                    size={17}
                    className="absolute left-4 top-4 text-gray-500"
                  />

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={anonymous || loading}
                    placeholder={
                      anonymous
                        ? "Your identity will stay hidden"
                        : "Write your name here..."
                    }
                    maxLength={60}
                    className="w-full border border-white/10 bg-[#080b14] py-4 pl-11 pr-4 text-sm text-white outline-none transition focus:border-[#c6a15b]/60 disabled:opacity-40"
                  />
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-3 text-sm text-gray-400">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                  disabled={loading}
                  className="accent-[#c6a15b]"
                />

                Send my message anonymously
              </label>

              <div>
                <label className="mb-2 block text-xs tracking-widest text-[#d6b36a]">
                  YOUR LITTLE MESSAGE
                </label>

                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write anything you want... A wish, a memory, a secret, or simply something you have always wanted to say."
                  maxLength={MAX_LENGTH}
                  rows={7}
                  disabled={loading}
                  className="w-full resize-none border border-white/10 bg-[#080b14] p-4 text-sm leading-7 text-white outline-none transition placeholder:text-gray-600 focus:border-[#c6a15b]/60"
                />

                <p className="mt-2 text-right text-xs text-gray-500">
                  {message.length}/{MAX_LENGTH}
                </p>
              </div>

              {error && (
                <p className="text-sm text-red-400">
                  {error}
                </p>
              )}

              <motion.button
                type="submit"
                disabled={loading || !message.trim()}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center gap-3 bg-[#c6a15b] px-6 py-4 text-xs font-semibold tracking-[0.2em] text-[#080b14] transition hover:bg-[#e9c77e] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={16} />

                {loading ? "SAVING YOUR LETTER..." : "FOLD MY LETTER"}
              </motion.button>

            </form>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
              <Lock size={13} />
              Your message will remain sealed until January 1.
            </div>

          </motion.div>
        )}

      </AnimatePresence>

    </section>
  );
}
