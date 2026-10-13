import React, { useMemo, useRef, useState } from "react";
import { Bot, Sparkles, Send, Paperclip, Mic } from "lucide-react";

export default function AIAssistant() {
  const [message, setMessage] = useState("");
  const inputRef = useRef(null);

  const suggestions = useMemo(
    () => [
      "What causes yellow leaves in rice?",
      "How to prevent fungal diseases?",
      "Best irrigation schedule for tomatoes?",
      "When to apply fertilizer?",
    ],
    []
  );

  function handleSuggestionClick(text) {
    setMessage(text);

    setTimeout(() => {
      inputRef.current?.focus();
    }, 10);
  }

  function handleSend() {
    if (!message.trim()) return;

    alert("Later connect with backend AI 🙂\n\nMessage: " + message);

    setMessage("");
  }

  return (
    <div className="min-h-[calc(100vh-120px)] flex flex-col">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="flex items-center gap-4">

        <div
          className="
            h-14 w-14
            rounded-3xl
            bg-gradient-to-br from-violet-500 to-fuchsia-500
            text-white
            shadow
            flex items-center justify-center
            shrink-0
          "
        >
          <Bot size={26} />
        </div>

        <div className="min-w-0">

          <div className="text-xl font-black text-gray-900 dark:text-white">
            AI Assistant
          </div>

          <div className="text-sm text-gray-600 dark:text-gray-300">
            Your smart farming companion
          </div>

        </div>

      </div>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className="flex-1 flex flex-col items-center px-4 py-10">

        {/* Sparkle Icon */}

        <div
          className="
            h-24 w-24
            rounded-[36px]
            bg-violet-50
            dark:bg-white/5
            flex items-center justify-center
            shrink-0
          "
        >
          <Sparkles
            className="text-violet-600 dark:text-violet-300"
            size={42}
          />
        </div>


        {/* Heading */}

        <h2
          className="
            mt-6
            text-3xl md:text-4xl
            font-black
            text-gray-900 dark:text-white
            text-center
          "
        >
          How can I help you today?
        </h2>


        {/* Description */}

        <p
          className="
            mt-3
            text-gray-600 dark:text-gray-300
            max-w-2xl
            text-base md:text-lg
            leading-relaxed
            text-center
          "
        >
          Ask me anything about crop diseases, irrigation,
          fertilizers, or farming best practices.
        </p>


        {/* =====================================================
            SUGGESTION CARDS
        ===================================================== */}

        <div
          className="
            mt-10
            w-full
            max-w-4xl
            grid
            grid-cols-1
            sm:grid-cols-2
            gap-5
          "
        >

          {suggestions.map((s) => (

            <button
              key={s}
              onClick={() => handleSuggestionClick(s)}
              className="
                group
                rounded-3xl
                border border-gray-200
                bg-white
                px-6 py-5
                text-left
                font-semibold
                text-gray-900

                hover:shadow-md
                hover:-translate-y-1
                transition-all
                duration-200

                dark:border-white/10
                dark:bg-gray-950/60
                dark:text-white
                dark:hover:bg-white/5
              "
            >
              <div className="flex items-center justify-between gap-4">

                <span>
                  {s}
                </span>

                <span
                  className="
                    text-emerald-500
                    opacity-0
                    group-hover:opacity-100
                    transition
                    shrink-0
                  "
                >
                  →
                </span>

              </div>

            </button>

          ))}

        </div>

      </div>


      {/* =====================================================
          BOTTOM INPUT
      ===================================================== */}

      <div className="w-full">

        <div
          className="
            w-full
            rounded-[28px]
            border border-gray-200
            bg-white
            shadow-sm

            dark:border-white/10
            dark:bg-gray-950/60
          "
        >

          <div className="flex items-center gap-3 px-4 py-3">

            {/* Input */}

            <input
              ref={inputRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask me anything about farming..."
              className="
                flex-1
                min-w-0
                bg-transparent
                outline-none
                font-semibold
                text-gray-900
                dark:text-white
                placeholder:text-gray-400
              "
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSend();
                }
              }}
            />


            {/* Attachment */}

            <button
              type="button"
              className="
                h-11 w-11
                rounded-2xl
                border border-gray-200
                hover:bg-gray-50
                flex items-center justify-center
                shrink-0

                dark:border-white/10
                dark:hover:bg-white/5
              "
              title="Attach"
            >
              <Paperclip size={18} />
            </button>


            {/* Voice */}

            <button
              type="button"
              className="
                h-11 w-11
                rounded-2xl
                border border-gray-200
                hover:bg-gray-50
                flex items-center justify-center
                shrink-0

                dark:border-white/10
                dark:hover:bg-white/5
              "
              title="Voice"
            >
              <Mic size={18} />
            </button>


            {/* Send */}

            <button
              type="button"
              onClick={handleSend}
              className="
                h-11
                px-5
                rounded-2xl
                bg-gradient-to-r
                from-emerald-500
                to-cyan-500
                text-white
                font-black
                shadow
                hover:opacity-95
                transition
                inline-flex
                items-center
                justify-center
                gap-2
                shrink-0
              "
              title="Send"
            >
              <Send size={18} />
              Send
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}