"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { waLink, waMessages } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./BrandIcons";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const styles = [
  { id: "rani", label: "Rani Pink", color: "#ff4d8d", glow: "rgba(255,77,141,.75)" },
  { id: "marigold", label: "Marigold", color: "#ffae3d", glow: "rgba(255,138,0,.75)" },
  { id: "moti", label: "Moti White", color: "#fff4e6", glow: "rgba(255,236,210,.7)" },
] as const;

const suggestions = ["Rahul ki Baraat", "Aman weds Riya", "Dulhe Raja", "Shubh Vivah"];

/** Interactive LED name-board preview. Visitors type a name, pick a colour and send it to Harsh. */
export default function NameInLights() {
  const [text, setText] = useState("Rahul ki Baraat");
  const [styleId, setStyleId] = useState<(typeof styles)[number]["id"]>("rani");
  const st = styles.find((s) => s.id === styleId)!;
  const shown = text.trim() || "Your Name Here";

  return (
    <section className="section overflow-hidden">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.25fr] lg:grid-rows-[auto_auto] lg:gap-x-16 lg:gap-y-9">
        <div className="max-lg:order-1 lg:col-start-1 lg:row-start-1 lg:self-end">
          <SectionHeading eyebrow="Try it now" line1="Put your name" line2="in lights." align="left">
            <p className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-body">
              Type the name you want glowing on top of the truck. Pick a colour, then send the design to Harsh in one tap.
            </p>
          </SectionHeading>
        </div>

        <Reveal delay={0.1} className="space-y-6 max-lg:order-3 lg:col-start-1 lg:row-start-2 lg:self-start">
            <div>
              <label htmlFor="board-text" className="eyebrow mb-2 block !text-[11px]">Your board text</label>
              <input
                id="board-text"
                value={text}
                maxLength={24}
                onChange={(e) => setText(e.target.value)}
                className="field font-serif !text-[20px]"
                placeholder="e.g. Rahul ki Baraat"
              />
              <div className="mt-3 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button key={s} type="button" onClick={() => setText(s)} className="rounded-full border border-line px-3 py-1.5 text-[13px] text-body transition-colors hover:border-accent hover:text-accent">
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <fieldset>
              <legend className="eyebrow mb-3 block !text-[11px]">Light colour</legend>
              <div className="flex flex-wrap gap-3">
                {styles.map((s) => (
                  <label key={s.id} className={`flex cursor-pointer items-center gap-2.5 rounded-[12px] border px-4 py-2.5 text-[14px] font-medium transition-colors ${styleId === s.id ? "border-accent text-ink" : "border-line text-body hover:border-accent"}`}>
                    <input type="radio" name="board-style" value={s.id} checked={styleId === s.id} onChange={() => setStyleId(s.id)} className="sr-only" />
                    <span className="h-3.5 w-3.5 rounded-full" style={{ background: s.color, boxShadow: `0 0 10px ${s.glow}` }} aria-hidden="true" />
                    {s.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <a href={waLink(waMessages.nameBoard(shown, st.label))} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <WhatsAppIcon size={18} /> Send My Board to Harsh
            </a>
        </Reveal>

        {/* The board: sits between heading and controls on phones, on the right on desktop */}
        <Reveal delay={0.15} className="max-lg:order-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="relative">
            <div className="led-board relative overflow-hidden rounded-[10px] px-6 py-14 sm:px-10 sm:py-20" style={{ ["--led" as string]: st.color, ["--led-glow" as string]: st.glow }}>
              <div className="led-bulbs" aria-hidden="true" />
              <p className="caps relative mb-5 text-center text-[10px] text-white/40">Live preview · LED name board</p>
              <div className="relative flex min-h-[2.6em] items-center justify-center text-center font-serif text-[clamp(2rem,5.5vw,3.6rem)] font-semibold italic leading-tight">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={styleId}
                    initial={{ opacity: 0, filter: "blur(6px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="led-text break-words"
                    aria-live="polite"
                  >
                    {shown}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
            {/* truck roof hint */}
            <div className="mx-auto h-3 w-[92%] rounded-b-[6px] bg-gradient-to-b from-[#2a1019] to-transparent" aria-hidden="true" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
