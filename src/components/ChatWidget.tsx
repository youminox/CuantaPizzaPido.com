"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import { formatFetchedAtES } from "@/lib/amazon-creators-client";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatRecommendedProduct {
  id?: string;
  asin?: string | null;
  badge?: string;
  title: string;
  subtitle?: string;
  image_url?: string | null;
  url: string;
  cta_label?: string;
  region?: AmazonStoreRegion;
  live?: boolean;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean;
  is_out_of_stock?: boolean;
  fetched_at?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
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
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [brokenImgs, setBrokenImgs] = useState<Record<string, boolean>>({});
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegionChange = (ev: Event) => {
      const custom = ev as CustomEvent<AmazonStoreRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener("cpp-region-change", onRegionChange);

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
    return () => {
      window.removeEventListener("cpp-region-change", onRegionChange);
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function trackProductClick(product: ChatRecommendedProduct) {
    try {
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          action: "track_click",
          session_id: sessionId,
          visitor_id: visitorId,
          article_slug: product.id || product.asin || "chat-product",
          article_title: product.title,
          category: "chat-recommended-product",
          target_url: product.url,
          page_url: window.location.href,
        }),
      }).catch(() => {});
    } catch {
      // never interrupt click navigation
    }
  }

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const activeRegion = detectUserAmazonRegion();
    setRegion(activeRegion);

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
          region: activeRegion,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recProducts: ChatRecommendedProduct[] = Array.isArray(data.recommended_products)
          ? data.recommended_products
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recProducts,
          },
        ]);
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
          className="flex h-[540px] w-[min(92vw,390px)] flex-col overflow-hidden rounded-3xl border-2 border-[#4A2618]/20 bg-[#FAF2EA] text-[#4A2618] shadow-2xl"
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
                  Cantidades, Tamaños €/cm² y Hornos · {region === "ES" ? "ES" : "US/Latam"}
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
              <div key={idx} className="space-y-2">
                <div
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "bg-[#4A2618] text-white"
                        : "border border-[#E4D2C3] bg-white text-[#4A2618]"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>

                {m.role === "assistant" &&
                  Array.isArray(m.recommended_products) &&
                  m.recommended_products.length > 0 && (
                    <div className="space-y-2 pl-1">
                      {m.recommended_products.map((prod, pIdx) => {
                        const imgKey = `${idx}-${pIdx}-${prod.asin || prod.id || prod.title}`;
                        const prodRegion = prod.region || region;
                        const canShowLivePrice =
                          prodRegion === "ES" &&
                          prod.live === true &&
                          Boolean(prod.price_display) &&
                          !prod.is_out_of_stock;
                        const fetchedLabel = canShowLivePrice
                          ? formatFetchedAtES(prod.fetched_at)
                          : "";

                        return (
                          <div
                            key={imgKey}
                            className="rounded-2xl border border-[#E4D2C3] bg-white p-3 shadow-sm"
                          >
                            <div className="flex gap-3">
                              {prod.image_url && !brokenImgs[imgKey] && (
                                <a
                                  href={prod.url}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  onClick={() => trackProductClick(prod)}
                                  className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#EFE1D4] bg-white p-1"
                                >
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={prod.image_url}
                                    alt={prod.title}
                                    loading="lazy"
                                    onError={() =>
                                      setBrokenImgs((prev) => ({ ...prev, [imgKey]: true }))
                                    }
                                    className="max-h-full max-w-full object-contain"
                                  />
                                </a>
                              )}

                              <div className="min-w-0 flex-1">
                                {prod.badge && (
                                  <span className="inline-block rounded-full bg-[#F6ECE4] px-2 py-0.5 font-mono text-[10px] font-bold text-[#4A2618]">
                                    {prod.badge}
                                  </span>
                                )}
                                <p className="mt-1 line-clamp-2 font-display text-xs font-extrabold leading-snug text-[#4A2618]">
                                  {prod.title}
                                </p>

                                {prodRegion === "ES" && prod.live === true && prod.is_out_of_stock && (
                                  <p className="mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                                    ⚠️ Temporalmente sin stock
                                  </p>
                                )}

                                {canShowLivePrice && (
                                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                    <span className="font-display text-sm font-black text-[#4A2618]">
                                      {prod.price_display}
                                    </span>
                                    {prod.list_price_display &&
                                      prod.list_price_display !== prod.price_display && (
                                        <span className="font-mono text-[10px] text-[#7C5B48] line-through">
                                          {prod.list_price_display}
                                        </span>
                                      )}
                                    {typeof prod.savings_percentage === "number" &&
                                      prod.savings_percentage > 0 && (
                                        <span className="rounded-full bg-[#2F5B34] px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                                          -{prod.savings_percentage}%
                                        </span>
                                      )}
                                    {prod.in_stock && (
                                      <span className="rounded-full bg-[#EEF5EE] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#2F5B34]">
                                        ✓ En stock
                                      </span>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#EFE1D4] pt-2">
                              <a
                                href={prod.url}
                                target="_blank"
                                rel="nofollow sponsored noopener noreferrer"
                                onClick={() => trackProductClick(prod)}
                                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D94E34] to-[#B83D26] px-3 py-1.5 font-display text-[11px] font-extrabold text-white shadow-sm transition-transform hover:-translate-y-0.5"
                              >
                                <span>{prod.cta_label || "Ver en Amazon"}</span>
                                <span className="rounded-full bg-white/20 px-1.5 py-0.5 font-mono text-[9px] uppercase">
                                  {prodRegion === "ES" ? "ES" : "US"}
                                </span>
                              </a>
                              {fetchedLabel && (
                                <span className="font-mono text-[9px] text-[#7C5B48]">
                                  {fetchedLabel}
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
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
