"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, AlertCircle, Loader2, ChevronDown } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { useDictionary, useHome } from "@/lib/i18n/DictionaryProvider";
import { pathFor } from "@/lib/i18n/routes";
import { phones } from "@/lib/contact";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading, container, largeButton, primaryButton } from "@/components/ui";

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
    <section id="contact" className="py-20 lg:py-28 overflow-hidden">
      <div className={container}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeading
              badge={t.contact.badge}
              part1={t.contact.title_part1}
              accent={t.contact.title_accent}
            />
            <p className="mt-6 mb-9 text-lg text-neutral-300 leading-relaxed max-w-prose">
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
                  <div className="w-16 h-20 rounded overflow-hidden border-2 border-line hover:border-accent transition-all">
                    <Image
                      src="/avatars/avatar.png"
                      alt={t.contact.avatar_alt_first}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <span className="absolute -bottom-1.5 -right-1.5 w-6 h-6 bg-[#0A66C2] rounded-full flex items-center justify-center shadow-md">
                    <FaLinkedin className="w-3.5 h-3.5 text-white" size={13} />
                  </span>
                </a>
                <div className="flex flex-col">
                  <span className="text-[15px] text-accent mb-0.5">{t.contact.write_to_first}</span>
                  <a href="mailto:hajnalka@devduo.eu" className="text-lg font-bold text-white hover:text-accent transition-colors break-all">hajnalka@devduo.eu</a>
                  <a href={`tel:${phones.hajnalka.e164}`} className="text-lg font-bold text-white hover:text-accent transition-colors">{phones.hajnalka.display}</a>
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
                  <div className="w-16 h-20 rounded overflow-hidden border-2 border-line hover:border-accent transition-all">
                    <Image
                      src="/avatars/Jocó.png"
                      alt={t.contact.avatar_alt_second}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <span className="absolute -bottom-1.5 -right-1.5 w-6 h-6 bg-[#0A66C2] rounded-full flex items-center justify-center shadow-md">
                    <FaLinkedin className="w-3.5 h-3.5 text-white" size={13} />
                  </span>
                </a>
                <div className="flex flex-col">
                  <span className="text-[15px] text-accent mb-0.5">{t.contact.write_to_second}</span>
                  <a href="mailto:jozsef@devduo.eu" className="text-lg font-bold text-white hover:text-accent transition-colors break-all">jozsef@devduo.eu</a>
                  <a href={`tel:${phones.jozsef.e164}`} className="text-lg font-bold text-white hover:text-accent transition-colors">{phones.jozsef.display}</a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-6 md:p-10 rounded bg-[#050505] border border-line"
          >
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12 relative z-10"
              >
                <CheckCircle className="w-16 h-16 text-accent mb-4" aria-hidden="true" />
                <h3 className="text-2xl font-black text-white mb-2">{t.contact.success.title}</h3>
                <p className="text-muted mb-6">{t.contact.success.body}</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="px-6 py-3 bg-accent text-black font-black uppercase tracking-wider rounded hover:bg-accent-hover transition-colors"
                >
                  {t.contact.success.again}
                </button>
              </motion.div>
            ) : (
              <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="block font-bold">{t.contact.form.name}</label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-field border border-line-strong rounded px-4 py-3 text-white focus:border-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact-email" className="block font-bold">{t.contact.form.email}</label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-field border border-line-strong rounded px-4 py-3 text-white focus:border-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-subject" className="block font-bold">{t.contact.form.subject}</label>
                  {/* appearance-none miatt a natív nyíl eltűnik, ezért saját jelzést teszünk be. */}
                  <div className="relative">
                    <select
                      id="contact-subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                      className="w-full bg-field border border-line-strong rounded pl-4 pr-11 py-3 text-white focus:border-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 appearance-none"
                    >
                      <option value="">{t.contact.form.choose}</option>
                      {t.contact.form.options.map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-message" className="block font-bold">{t.contact.form.message}</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full bg-field border border-line-strong rounded px-4 py-3 text-white focus:border-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 resize-none"
                  />
                </div>

                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-center space-x-2 p-3 bg-red-950 border border-red-700 rounded text-red-200 text-sm"
                  >
                    <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <p className="text-sm text-muted leading-relaxed">
                  {t.contact.form.privacy_notice_before}
                  <Link
                    href={pathFor("privacy_policy", locale)}
                    className="font-semibold text-accent hover:underline"
                  >
                    {t.contact.form.privacy_notice_link}
                  </Link>
                  {t.contact.form.privacy_notice_after}
                </p>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className={`${primaryButton} ${largeButton} w-full disabled:opacity-60 disabled:cursor-not-allowed`}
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
