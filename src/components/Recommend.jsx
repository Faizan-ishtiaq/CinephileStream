import { useState } from "react";
import { BACKEND_URL } from "../api/Tmdb";

const SUGGESTIONS = [
  "Tight sci-fi thriller under 2 hours",
  "Cozy mystery series like Only Murders",
  "Dark psychological drama from the 2010s",
  "Funny weekend movie with great pacing",
];

const Recommend = () => {
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sendPrompt = async (promptText) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`${BACKEND_URL}/recommend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }

      const data = await response.json();
      if (!data?.reply) {
        throw new Error("Empty response");
      }

      setHistory((prev) => [...prev, { prompt: trimmed, reply: data.reply }]);
    } catch {
      setError("Could not get recommendations right now. Please try again.");
      setMessage(trimmed);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendPrompt(message);
  };

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 pt-28 pb-20 sm:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          AI Picks
        </h1>
        <p className="mt-2 text-sm text-neutral-400 sm:text-base">
          Describe a mood, genre, runtime, or compare two titles to find what to watch next.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="e.g. Something suspenseful like Prisoners..."
          className="h-12 flex-1 rounded bg-[#222] px-4 text-sm text-white placeholder-neutral-500 outline-none ring-1 ring-white/15 transition focus:ring-white/40"
        />
        <button
          type="submit"
          disabled={loading || !message.trim()}
          className="h-12 shrink-0 rounded bg-[#e50914] px-7 text-sm font-semibold text-white transition hover:bg-[#f6121d] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Thinking..." : "Get Picks"}
        </button>
      </form>

      {history.length === 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {SUGGESTIONS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => sendPrompt(prompt)}
              disabled={loading}
              className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-neutral-300 transition hover:border-white/35 hover:text-white disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {history.length > 0 && (
        <div className="mt-8 space-y-6">
          {history.map((entry, idx) => (
            <div
              key={idx}
              className="rounded-lg bg-[#1b1b1b] p-5 ring-1 ring-white/10"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                You asked
              </p>
              <p className="mt-1 text-sm font-medium text-white">{entry.prompt}</p>
              <div className="my-4 h-px bg-white/10" />
              <p className="whitespace-pre-line text-sm leading-relaxed text-neutral-200">
                {entry.reply}
              </p>
            </div>
          ))}

          <button
            type="button"
            onClick={() => setHistory([])}
            className="text-xs text-neutral-400 underline-offset-4 hover:text-white hover:underline"
          >
            Clear history
          </button>
        </div>
      )}
    </main>
  );
};

export default Recommend;
