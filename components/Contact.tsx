"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Send, CheckCircle, AlertCircle, Loader2, ChevronDown } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { useDictionary, useHome } from "@/lib/i18n/DictionaryProvider";
import { pathFor } from "@/lib/i18n/routes";
import { PHONE_DISPLAY, PHONE_E164 } from "@/lib/contact";
import Image from "next/image";
import Link from "next/link";

export default function Contact() {
  const { locale } = useDictionary();
  const t = useHome();

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // A szerver hibakódot ad vissza, a szöveget a kliens választja ki a szótárból,
  // így a hibaüzenet is az oldal nyelvén jelenik meg.
  const errorText = (code: unknown) => {
    const messages = t.contact.errors;
    switch (code) {
      case "missing_fields":
        return messages.missing_fields;
      case "send_failed":
        return messages.send_failed;
      default:
        return messages.server_error;
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(errorText(data?.error));
        setStatus("error");
      } else {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      }
    } catch {
      setErrorMsg(t.contact.errors.network);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-accent-secondary-text font-bold tracking-widest uppercase text-sm mb-4 md:text-center lg:text-left">
              {t.contact.badge}
            </p>
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight text-slate-900 md:text-center lg:text-left">
              {t.contact.title_part1} <br />
              <span className="text-slate-500">{t.contact.title_accent}</span>
            </h2>
            <p className="text-lg text-slate-600 mb-12 leading-relaxed max-w-md md:text-center lg:text-left md:max-w-none lg:max-w-md">
              {t.contact.description}
            </p>

            <div className="space-y-6">
                 {/* Hajnalka */}
              <div className="flex items-center space-x-4 group">
                <a
                  href="https://www.linkedin.com/in/hajnalka-maro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex-shrink-0"
                  title={t.contact.linkedin_label}
                >
                  <div className="w-16 h-20 rounded-2xl overflow-hidden border-2 border-accent-secondary/20 hover:border-accent-secondary transition-all shadow-sm">
                    <Image
                      src="/avatars/avatar.png"
                      alt={t.contact.avatar_alt_first}
                      width={64}
                      height={64}
                      quality={95}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <span className="absolute -bottom-1.5 -right-1.5 w-6 h-6 bg-[#0A66C2] rounded-full flex items-center justify-center shadow-md">
                    <FaLinkedin className="w-3.5 h-3.5 text-white" size={13} />
                  </span>
                </a>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-accent-secondary-text uppercase tracking-widest mb-1">{t.contact.write_to_first}</span>
                  <a href="mailto:hajnalka@devduo.eu" className="text-md font-medium text-slate-900 hover:text-accent-secondary-text transition-colors break-all">hajnalka@devduo.eu</a>
                </div>
              </div>
              {/* Jocó */}
              <div className="flex items-center space-x-4 group">
                <a
                  href="https://www.linkedin.com/in/jozseftar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex-shrink-0"
                  title={t.contact.linkedin_label}
                >
                  <div className="w-16 h-20 rounded-2xl overflow-hidden border-2 border-accent-primary/20 hover:border-accent-primary transition-all shadow-sm">
                    <Image
                      src="/avatars/Jocó.png"
                      alt={t.contact.avatar_alt_second}
                      width={64}
                      height={64}
                      quality={95}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <span className="absolute -bottom-1.5 -right-1.5 w-6 h-6 bg-[#0A66C2] rounded-full flex items-center justify-center shadow-md">
                    <FaLinkedin className="w-3.5 h-3.5 text-white" size={13} />
                  </span>
                </a>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-accent-primary-text uppercase tracking-widest mb-1">{t.contact.write_to_second}</span>
                  <a href="mailto:jozsef@devduo.eu" className="text-md font-medium text-slate-900 hover:text-accent-primary-text transition-colors break-all">jozsef@devduo.eu</a>
                </div>
              </div>
              {/* Telefon */}
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 flex-shrink-0 rounded-2xl bg-accent-primary/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-accent-primary-text" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-accent-primary-text uppercase tracking-widest mb-1">{t.contact.phone_label}</span>
                  <a href={`tel:${PHONE_E164}`} className="text-md font-medium text-slate-900 hover:text-accent-primary-text transition-colors">{PHONE_DISPLAY}</a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 rounded-3xl bg-white border border-black/5 relative overflow-hidden shadow-xl"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/5 rounded-full blur-3xl" />

            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12 relative z-10"
              >
                <CheckCircle className="w-16 h-16 text-green-500 mb-4" aria-hidden="true" />
                <h3 className="text-2xl font-black text-slate-900 mb-2">{t.contact.success.title}</h3>
                <p className="text-slate-600 mb-6">{t.contact.success.body}</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="px-6 py-3 bg-accent-primary text-white font-bold rounded-xl hover:bg-accent-primary/90 transition-colors"
                >
                  {t.contact.success.again}
                </button>
              </motion.div>
            ) : (
              <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">{t.contact.form.name}</label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:border-accent-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary-text placeholder:text-slate-400"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact-email" className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">{t.contact.form.email}</label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:border-accent-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary-text placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-subject" className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">{t.contact.form.subject}</label>
                  {/* appearance-none miatt a natív nyíl eltűnik, ezért saját jelzést teszünk be. */}
                  <div className="relative">
                    <select
                      id="contact-subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-11 py-3 text-slate-800 focus:border-accent-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary-text appearance-none"
                    >
                      <option value="">{t.contact.form.choose}</option>
                      {t.contact.form.options.map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-message" className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">{t.contact.form.message}</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:border-accent-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary-text placeholder:text-slate-400 resize-none"
                  />
                </div>

                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm"
                  >
                    <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <p className="text-xs text-slate-500 leading-relaxed">
                  {t.contact.form.privacy_notice_before}
                  <Link
                    href={pathFor("privacy_policy", locale)}
                    className="font-semibold text-accent-primary-text hover:underline"
                  >
                    {t.contact.form.privacy_notice_link}
                  </Link>
                  {t.contact.form.privacy_notice_after}
                </p>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full py-4 bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-black rounded-xl flex items-center justify-center space-x-2 hover:opacity-90 transition-all shadow-lg shadow-accent-primary/20 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                      <span>{t.contact.form.sending}</span>
                    </>
                  ) : (
                    <>
                      <span>{t.contact.form.submit}</span>
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
