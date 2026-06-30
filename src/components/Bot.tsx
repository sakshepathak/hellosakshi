import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { reply, isGreeting, GREETING, QUICK_REPLIES } from "../bot/brain";

interface Msg {
  id: number;
  who: "bot" | "me";
  text: string;
}

let uid = 0;

export default function Bot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [showQuick, setShowQuick] = useState(false);
  const [greeted, setGreeted] = useState(false);
  const [field, setField] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  // auto-scroll log
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, showQuick]);

  // cleanup timers on unmount
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // while the cursor is over the card, never let the wheel scroll the page behind it.
  // the message log still scrolls internally; only page-scroll bleed-through is blocked.
  useEffect(() => {
    const card = cardRef.current;
    if (!open || !card) return;
    const onWheel = (e: WheelEvent) => {
      const log = logRef.current;
      if (log && log.contains(e.target as Node)) {
        const { scrollTop, scrollHeight, clientHeight } = log;
        const atTop = e.deltaY < 0 && scrollTop <= 0;
        const atBottom = e.deltaY > 0 && scrollTop + clientHeight >= scrollHeight;
        if (atTop || atBottom) e.preventDefault(); // don't chain past the log's edges
      } else {
        e.preventDefault(); // over the card chrome (header / input) → block page scroll
      }
    };
    card.addEventListener("wheel", onWheel, { passive: false });
    return () => card.removeEventListener("wheel", onWheel);
  }, [open]);

  const push = (who: Msg["who"], text: string) =>
    setMsgs((m) => [...m, { id: uid++, who, text }]);

  const openBot = () => setOpen(true);

  // play the "o god i hate texting" greeting, then reveal the suggestions
  const playGreeting = () => {
    setGreeted(true);
    setTyping(true);
    GREETING.forEach((t, i) => {
      timers.current.push(
        window.setTimeout(() => {
          if (i === 0) setTyping(false);
          push("bot", t);
        }, 500 + i * 850)
      );
    });
    timers.current.push(
      window.setTimeout(() => setShowQuick(true), 500 + GREETING.length * 850)
    );
  };

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    setShowQuick(false);
    push("me", text);
    setField("");

    // if they haven't been greeted yet and they say hi → run the greeting
    if (!greeted && isGreeting(text)) {
      playGreeting();
      return;
    }

    // otherwise answer normally (unknown questions nudge them to reach out)
    setTyping(true);
    const answer = reply(text);
    const delay = Math.min(1400, 500 + answer.length * 12);
    timers.current.push(
      window.setTimeout(() => {
        setTyping(false);
        push("bot", answer);
      }, delay)
    );
  };

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            className="bot-fab"
            aria-label="Chat with Sakshi's bot"
            onClick={openBot}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ y: -3, rotate: -6 }}
          >
            <span>◕‿◕</span>
            <motion.span
              className="bot-fab__ping"
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            key="scrim"
            className="bot-scrim"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={cardRef}
            className="bot"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <div className="bot__head">
              <div className="bot__who">
                <span className="bot__avatar">◕‿◕</span>
                <div>
                  <strong>sakshi's ai bot</strong>
                  <span className="bot__status">online · reluctantly</span>
                </div>
              </div>
              <button className="bot__close" aria-label="close" onClick={() => setOpen(false)}>
                ✕
              </button>
            </div>

            <div className="bot__log" ref={logRef}>
              {msgs.map((m) => (
                <motion.div
                  key={m.id}
                  className={`msg msg--${m.who}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {m.text}
                </motion.div>
              ))}
              {typing && (
                <div className="msg msg--bot msg--typing">
                  <span /><span /><span />
                </div>
              )}
            </div>

            {showQuick && (
              <div className="bot__quick">
                {QUICK_REPLIES.map((q) => (
                  <button key={q} onClick={() => send(q)}>
                    {q}
                  </button>
                ))}
              </div>
            )}

            <form
              className="bot__input"
              onSubmit={(e) => {
                e.preventDefault();
                send(field);
              }}
            >
              <input
                value={field}
                onChange={(e) => setField(e.target.value)}
                type="text"
                placeholder={greeted ? "ask me anything…" : "say hi 👋"}
                autoComplete="off"
              />
              <button type="submit" aria-label="send">↑</button>
            </form>
            <p className="bot__disclaimer">
              a (very) unofficial bot. opinions 100% real, replies 100% canned.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
