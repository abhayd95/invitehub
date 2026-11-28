"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { confettiCannon } from "@/lib/effects";
import { getTemplateAsset } from "@/lib/templateAssets";

export default function RsvpSection({
  accent,
  textColor,
  surface,
  hi,
  category,
  hostWhatsApp,
  eventNames,
}: {
  accent: string;
  textColor: string;
  surface: string;
  hi: boolean;
  category: string;
  hostWhatsApp?: string;
  eventNames: string;
}) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [demoOnly, setDemoOnly] = useState(false);
  const seal = getTemplateAsset(category, "seal") || getTemplateAsset("_shared", "seal");

  if (done) {
    return (
      <div className="flex flex-col items-center gap-2 py-6 text-center">
        <CheckCircle2 className="h-10 w-10" style={{ color: accent }} />
        <p className="font-heading font-semibold">{hi ? "धन्यवाद!" : "Thank you!"}</p>
        <p className="text-xs opacity-70">
          {demoOnly
            ? hi
              ? "डेमो: आरएसवीपी नहीं भेजा गया।"
              : "Demo: RSVP not sent."
            : hi
              ? "व्हाट्सऐप पर भेजने के लिए तैयार।"
              : "Ready to send on WhatsApp."}
        </p>
      </div>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        className="mx-auto flex flex-col items-center gap-2 py-4"
        onClick={() => setOpen(true)}
        aria-label={hi ? "आरएसवीपी खोलें" : "Open RSVP"}
      >
        <motion.div
          className="relative flex h-20 w-20 items-center justify-center rounded-full shadow-lg"
          style={{
            background: "radial-gradient(circle at 35% 30%, #9a2a45, #5c1528 70%)",
            boxShadow: `0 0 20px ${accent}55`,
          }}
          whileHover={{ scale: 1.05 }}
          animate={{ boxShadow: [`0 0 12px ${accent}44`, `0 0 22px ${accent}77`, `0 0 12px ${accent}44`] }}
          transition={{ repeat: Infinity, duration: 2.4 }}
        >
          {seal && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={seal}
              alt=""
              className="absolute inset-0 h-full w-full rounded-full object-cover opacity-85"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          )}
          <span className="relative font-heading text-xs font-bold text-[#f0d48a]">RSVP</span>
        </motion.div>
        <span className="font-script text-sm" style={{ color: accent }}>
          {hi ? "खोलने के लिए क्लिक करें" : "Click to open"}
        </span>
      </button>
    );
  }

  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const name = String(fd.get("name") || "").trim();
        const guests = String(fd.get("guests") || "1");
        const attending = String(fd.get("attending") || "yes");
        const message = String(fd.get("message") || "").trim();

        const body = [
          hi ? "नमस्ते! आरएसवीपी:" : "Hello! RSVP:",
          `${hi ? "कार्यक्रम" : "Event"}: ${eventNames}`,
          `${hi ? "नाम" : "Name"}: ${name}`,
          `${hi ? "मेहमान" : "Guests"}: ${guests}`,
          `${hi ? "उपस्थिति" : "Attending"}: ${attending === "yes" ? (hi ? "हाँ" : "Yes") : hi ? "नहीं" : "No"}`,
          message ? `${hi ? "संदेश" : "Message"}: ${message}` : "",
        ]
          .filter(Boolean)
          .join("\n");

        if (hostWhatsApp && hostWhatsApp.replace(/\D/g, "").length >= 10) {
          const num = hostWhatsApp.replace(/\D/g, "");
          window.open(buildWhatsAppUrl(body, { phone: num, toBusiness: false }), "_blank");
          setDemoOnly(false);
        } else {
          setDemoOnly(true);
        }
        setDone(true);
        confettiCannon();
      }}
    >
      <input
        name="name"
        required
        placeholder={hi ? "आपका नाम" : "Your name"}
        className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none"
        style={{ borderColor: `${accent}55`, background: surface, color: textColor }}
      />
      <input
        name="guests"
        type="number"
        min={1}
        defaultValue={1}
        placeholder={hi ? "मेहमान" : "Guests"}
        className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none"
        style={{ borderColor: `${accent}55`, background: surface, color: textColor }}
      />
      <select
        name="attending"
        className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none"
        style={{ borderColor: `${accent}55`, background: surface, color: textColor }}
        defaultValue="yes"
      >
        <option value="yes">{hi ? "हाँ, आऊँगा/आऊँगी" : "Yes, attending"}</option>
        <option value="no">{hi ? "नहीं आ पाऊँगा/पाऊँगी" : "Sorry, can't make it"}</option>
      </select>
      <textarea
        name="message"
        rows={3}
        placeholder={hi ? "संदेश (वैकल्पिक)" : "Message (optional)"}
        className="w-full rounded-xl border px-3 py-2.5 text-sm outline-none"
        style={{ borderColor: `${accent}55`, background: surface, color: textColor }}
      />
      <button
        type="submit"
        className="w-full rounded-full py-2.5 text-sm font-semibold transition-transform active:scale-[0.97]"
        style={{ background: accent, color: surface }}
      >
        {hi ? "भेजेँ" : "Send RSVP"}
      </button>
    </form>
  );
}
