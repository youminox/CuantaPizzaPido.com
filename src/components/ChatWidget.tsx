"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asistente de CuantaPizzaPido.com. Dime cuántos adultos y niños sois o qué horno, piedra o utensilio buscas y te ayudo al instante.";

const INITIAL_SUGGESTIONS = [
  "¿Cuántas pizzas familiares pido para 12 adultos y 6 niños?",
  "¿Conviene más 2 medianas de 30 cm o 1 familiar de 40 cm?",
  "¿Qué horno eléctrico de 400 °C recomiendas: G3 Ferrari Delizia o Ariete 909?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("cpp-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("cpp_visitor_id");
      if (!vid) {
        vid = `cpp-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("cpp_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage restrictions
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options.slice(0, 3));
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude conectar con el asesor en este momento. Puedes calcular las pizzas exactas ahora mismo en nuestra Calculadora de CuantaPizzaPido.com.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Hubo un problema temporal de red. Intenta de nuevo o usa nuestra Calculadora Interactiva de pizzas y superficie.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div
          className="flex h-[510px] w-[min(92vw,375px)] flex-col overflow-hidden rounded-3xl border-2 border-[#4A2618]/20 bg-[#FAF2EA] text-[#4A2618] shadow-2xl"
          role="dialog"
          aria-label="Asesor Pizzero de CuantaPizzaPido.com"
        >
          <div className="flex items-center justify-between bg-[#4A2618] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E8C4AE] text-sm">
                🍕
              </span>
              <div>
                <p className="font-display text-sm font-extrabold text-white">
                  Asesor CuantaPizzaPido
                </p>
                <p className="font-mono text-[10px] text-[#E8C4AE]">
                  Cantidades, Tamaños €/cm² y Hornos
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="rounded-full p-1.5 text-[#E8C4AE] hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div
            data-lenis-prevent=""
            className="flex-1 space-y-3 overflow-y-auto bg-[#FAF2EA] p-4 text-sm"
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#4A2618] text-white"
                      : "border border-[#E4D2C3] bg-white text-[#4A2618]"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#E4D2C3] bg-white px-3.5 py-2 text-xs text-[#7C5B48]">
                  Calculando respuesta pizzera...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#E4D2C3] bg-[#F6ECE4] px-3 py-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#D8B29C] bg-white px-2.5 py-1 text-left text-[11px] font-semibold text-[#4A2618] transition-colors hover:bg-[#E8C4AE]/50"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={onSubmit}
            className="flex items-center gap-2 border-t border-[#E4D2C3] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: ¿Cuántas pizzas para 18 personas?"
              className="flex-1 rounded-full border border-[#D8B29C] bg-[#FAF2EA] px-3.5 py-2 text-xs text-[#4A2618] placeholder-[#7C5B48] focus:border-[#D94E34] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-[#D94E34] px-4 py-2 font-display text-xs font-extrabold text-white transition-opacity disabled:opacity-50"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="shine flex items-center gap-2.5 rounded-full border-2 border-white/70 bg-[#4A2618] px-5 py-3.5 font-display text-sm font-extrabold text-white shadow-2xl transition-transform hover:-translate-y-0.5"
        >
          <span className="text-base">🍕</span>
          <span>¿Cuánta pizza pido?</span>
        </button>
      )}
    </div>
  );
}
