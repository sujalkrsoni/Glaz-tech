"use client";

import { motion } from "framer-motion";
import {
  CheckCircle,
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  MoveUpRight,
} from "lucide-react";
import { useState } from "react";
import DynamicHeroSection from "@/app/(web)/sections/DynamicHeroSection";
import BlueCTA from "@/app/(web)/sections/blue-cta";
import { Post } from "@/hooks/apiUtils";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const [validationState, setValidationState] = useState({
    name: null,
    phone: null,
    email: null,
    subject: null,
    message: null,
  });

  const validateName = (value: string) => value.trim().length >= 2;
  const validatePhone = (value: string) =>
    /^\+?[0-9\s().-]{7,20}$/.test(value.trim());
  const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const validateSubject = (value: string) => value.trim().length >= 3;
  const validateMessage = (value: string) => value.trim().length >= 10;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<
    | { type: "success" | "error"; message: string }
    | null
  >(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitResult) setSubmitResult(null);

    let isValid = null;
    if (value.trim()) {
      if (name === "name") isValid = validateName(value);
      if (name === "phone") isValid = validatePhone(value);
      if (name === "email") isValid = validateEmail(value);
      if (name === "subject") isValid = validateSubject(value);
      if (name === "message") isValid = validateMessage(value);
    }

    setValidationState((prev) => ({ ...prev, [name]: isValid }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitResult(null);

    const nextValidation = {
      name: validateName(formData.name),
      phone: validatePhone(formData.phone),
      email: validateEmail(formData.email),
      subject: validateSubject(formData.subject),
      message: validateMessage(formData.message),
    };

    setValidationState(nextValidation as any);

    const isValid = Object.values(nextValidation).every(Boolean);
    if (!isValid) {
      setSubmitResult({
        type: "error",
        message: "Please fill in all fields correctly before submitting.",
      });
      return;
    }

    try {
      setIsSubmitting(true);

      await Post(
        "api/inquiry",
        {
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          source: "contact-us",
        },
        15000,
      );

      setSubmitResult({
        type: "success",
        message: "Thanks! Your inquiry has been submitted. We'll contact you soon.",
      });

      setFormData({
        name: "",
        phone: "",
        email: "",
        subject: "",
        message: "",
      });
      setValidationState({
        name: null,
        phone: null,
        email: null,
        subject: null,
        message: null,
      });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to submit inquiry";
      setSubmitResult({ type: "error", message: errorMessage });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <DynamicHeroSection
        pageName="Contact Us"
        description="Get in touch with our team. We're here to answer all your questions and discuss your project needs."
        backgroundImage="/assets/image/hero3.png"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        ctaButton={{ text: "Enquiry Now", href: "#contact-form" }}
      />

      <section className="bg-white text-slate-900">
        <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          {/* ===== FORM + MAP SECTION ===== */}
          <div
            id="contact-form"
            className="relative mx-auto max-w-7xl grid lg:grid-cols-2 gap-8 lg:gap-12 mb-20 items-stretch"
          >
            {/* Form Card - Enhanced Design */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group/form relative h-full flex flex-col overflow-hidden rounded-[2.5rem] bg-white p-8 sm:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-slate-100 transition-all duration-700"
            >
              {/* Background Accents */}
              <div className="absolute -top-20 -right-20 w-72 h-72 bg-gradient-to-br from-cyan-100/30 to-blue-100/30 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full">
                {/* Header Section */}
                <div className="mb-10">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-cyan-500">
                      Get in Touch
                    </span>
                    <div className="h-[1px] w-12 bg-cyan-500/30" />
                  </div>

                  <div className="overflow-hidden mb-4">
                    <h2 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[0.9] text-slate-900">
                      Let&apos;s{" "}
                      <span className="relative inline-block">
                        <span className="italic font-serif text-cyan-500 relative z-10">
                          Talk
                        </span>
                        <div className="absolute bottom-2 left-0 w-full h-2 bg-cyan-50 -z-0" />
                      </span>
                    </h2>
                  </div>

                  <p className="mt-6 text-slate-500 text-sm sm:text-base leading-relaxed max-w-md border-l-2 border-cyan-500/30 pl-4">
                    Tell us about your project — our team will review your
                    requirements and get back within 24 hours.
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 bg-cyan-50 rounded-full">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs font-medium text-cyan-700">
                      Typically replies within 24h
                    </span>
                  </div>
                </div>

                {/* Main Form */}
                <form className="space-y-5 mt-auto" onSubmit={handleSubmit}>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="relative group/input">
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/5 transition-all outline-none"
                      />
                      {validationState.name === true && (
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500 font-bold">
                          ✓
                        </span>
                      )}
                      {validationState.name === false && (
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500 font-bold">
                          ✕
                        </span>
                      )}
                    </div>

                    <div className="relative group/input">
                      <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/5 transition-all outline-none"
                      />
                      {validationState.email === true && (
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500 font-bold">
                          ✓
                        </span>
                      )}
                      {validationState.email === false && (
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500 font-bold">
                          ✕
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="relative group/input">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/5 transition-all outline-none"
                    />
                    {validationState.phone === true && (
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500 font-bold">
                        ✓
                      </span>
                    )}
                    {validationState.phone === false && (
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500 font-bold">
                        ✕
                      </span>
                    )}
                  </div>

                  <div className="relative group/input">
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/5 transition-all outline-none"
                    />
                    {validationState.subject === true && (
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500 font-bold">
                        ✓
                      </span>
                    )}
                    {validationState.subject === false && (
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500 font-bold">
                        ✕
                      </span>
                    )}
                  </div>

                  <div className="relative group/input">
                    <textarea
                      name="message"
                      placeholder="Tell us about your project..."
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/5 transition-all outline-none resize-none"
                    />
                    {validationState.message === true && (
                      <span className="absolute right-4 top-4 text-green-500 font-bold">
                        ✓
                      </span>
                    )}
                    {validationState.message === false && (
                      <span className="absolute right-4 top-4 text-red-500 font-bold">
                        ✕
                      </span>
                    )}
                  </div>

                  {submitResult ? (
                    <div
                      className={`rounded-2xl border px-4 py-3 text-sm ${
                        submitResult.type === "success"
                          ? "border-green-200 bg-green-50 text-green-700"
                          : "border-red-200 bg-red-50 text-red-700"
                      }`}
                    >
                      {submitResult.message}
                    </div>
                  ) : null}

                  <BlueCTA
                    text={isSubmitting ? "Sending..." : "Send Message"}
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full"
                  />
                </form>
              </div>
            </motion.div>

            {/* ===== MAP CARD (FULL RIGHT) ===== */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.2,
              }}
              className="group/map relative h-full min-h-[600px] rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-700"
            >
              <iframe
                src="https://maps.google.com/maps?q=Dubai&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 transition-all duration-1000"
                loading="lazy"
                title="Dubai Map"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-2xl">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
                      <MapPin
                        size={18}
                        className="text-cyan-600 animate-bounce"
                      />
                      Glaz-Tech Aluminium & Glass
                    </h4>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      Al Quasis Industrial Area 1, Dubai
                      <br />
                      United Arab Emirates
                    </p>
                  </div>
                  <a
                    href="#"
                    className="text-cyan-600 hover:text-cyan-700 p-2 bg-cyan-50 rounded-xl transition-colors"
                  >
                    <ArrowUpRight size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* CONTACT CARDS - FULL CONTENT RESTORED */}
          {/* CONTACT CARDS - REFINED ARCHITECTURAL STRIPS */}
          <div className="grid mx-auto max-w-7xl sm:grid-cols-3 gap-6 mb-24 px-4 sm:px-0">
            {[
              {
                icon: <Phone size={20} />,
                title: "Direct Line",
                detail: "+971 56 234 5099",
                sub: "Mon–Sat, 9AM–6PM",
                href: "tel:+971562345099",
              },
              {
                icon: <Mail size={20} />,
                title: "Email Inquiry",
                detail: "info@glaz-tech.com",
                sub: "Response within 24h",
                href: "mailto:info@glaz-tech.com",
              },
              {
                icon: <MapPin size={20} />,
                title: "Our Studio",
                detail: "Al Quasis, Dubai",
                sub: "Industrial Area 1",
                href: "#",
              },
            ].map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative block"
              >
                {/* Dynamic Border Glow */}
                <div className="absolute -inset-[1px] bg-slate-200 rounded-3xl transition-all duration-500 " />

                {/* Card Body */}
                <div className="relative bg-white rounded-[1.45rem] p-6 flex items-center gap-5 overflow-hidden transition-colors duration-500">
                  {/* Animated Icon Box */}
                  <div className="relative shrink-0 w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-50 border border-slate-100 text-slate-400 transition-all duration-500 group-hover:bg-slate-900 group-hover:text-white group-hover:rotate-[10deg] group-hover:scale-110">
                    {item.icon}
                    {/* Subtle Pulse for Live Feel */}
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-500 rounded-full opacity-0 group-hover:opacity-100 animate-ping" />
                  </div>

                  {/* Text Content */}
                  <div className="flex-grow min-w-0">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-cyan-600 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-base font-bold text-slate-900 truncate mb-0.5">
                      {item.detail}
                    </p>
                    <p className="text-[11px] font-medium text-slate-400">
                      {item.sub}
                    </p>
                  </div>

                  {/* Minimalist Arrow */}
                  <div className="shrink-0 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                    <ArrowUpRight size={18} className="text-cyan-500" />
                  </div>

                  {/* Shine Wipe Effect */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[20deg] group-hover:left-[200%] transition-all duration-1000 ease-in-out" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* ABOUT SECTION - FULL CONTENT RESTORED */}
          <section className="relative left-1/2 -translate-x-1/2 w-screen py-24 bg-slate-50 overflow-hidden text-slate-900">
            <div className="relative max-w-7xl mx-auto px-6 lg:px-16">
              <div className="relative max-w-5xl mb-20">
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-tight mb-6">
                  Welcome to{" "}
                  <span className="font-serif italic text-cyan-600">
                    Glaz-Tech
                  </span>{" "}
                  Aluminium and Glass L.L.C.
                </h3>
                <div className="h-[2px] w-16 bg-cyan-400 mb-6" />
                <div className="text-slate-600 leading-relaxed text-base sm:text-lg space-y-6">
                  <p>
                    As leading manufacturers and suppliers of cutting-edge{" "}
                    <span className="text-slate-900 font-medium">
                      glass and aluminium systems
                    </span>{" "}
                    in Dubai and the wider UAE, we are committed to transforming
                    architectural visions into{" "}
                    <span className="text-cyan-600 font-semibold">
                      stunning reality
                    </span>
                    . Whether you are an architect, developer, contractor, or a
                    homeowner seeking premium solutions, Glaz-Tech offers a
                    comprehensive suite of products designed for{" "}
                    <span className="font-medium text-slate-900">
                      superior performance, aesthetic appeal
                    </span>{" "}
                    and long-term durability.
                  </p>
                  <p>
                    We invite you to reach out to our specialist team today to
                    discuss your project requirements across our full spectrum
                    of offerings, including{" "}
                    <span className="text-cyan-600 font-medium">
                      Automatic doors
                    </span>
                    , bespoke Office glass partitions, elegant Shower
                    enclosures, and innovative Movable partitions. Your seamless
                    connection to expert consultation, detailed quotations, and
                    professional installation begins here.
                  </p>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-10 ">
                {/* CARD 1 */}
                <div className="group relative p-10 rounded-[2.5rem] bg-white border border-slate-100 hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] transition-all duration-500">
                  <h4 className="text-2xl font-semibold mb-4 group-hover:text-cyan-600 transition-colors">
                    The Future of Access: Automatic, Sensor, and Revolving Door
                    Systems
                  </h4>
                  <div className="h-[2px] w-12 bg-cyan-600 mb-6 transition-all group-hover:w-20" />
                  <p className="text-slate-500 leading-relaxed text-sm mb-6">
                    In the bustling commercial, retail, and hospitality sectors
                    of the UAE, the efficiency and accessibility of entryways
                    are paramount...
                  </p>
                  <ul className="space-y-4 text-sm text-slate-600">
                    <li className="flex items-start gap-3">
                      <CheckCircle
                        className="text-cyan-600 shrink-0 mt-0.5"
                        size={20}
                      />
                      <span>
                        Our range of Automatic doors is engineered for
                        high-traffic environments, ensuring reliable, smooth,
                        and energy-efficient operation.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle
                        className="text-cyan-600 shrink-0 mt-0.5"
                        size={20}
                      />
                      <span>
                        Cutting-edge sensor doors technology ensures
                        instantaneous and reliable entry and exit, minimizing
                        heat transfer and reducing HVAC costs.
                      </span>
                    </li>
                  </ul>
                </div>

                {/* CARD 2 */}
                <div className="group relative p-10 rounded-[2.5rem] bg-white border border-slate-100 hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] transition-all duration-500">
                  <h4 className="text-2xl font-semibold mb-4 group-hover:text-cyan-600 transition-colors">
                    Mastering Space: Sliding, Bi-Folding, and Glass Door
                    Innovation
                  </h4>
                  <div className="h-[2px] w-12 bg-cyan-600 mb-6 transition-all group-hover:w-20" />
                  <p className="text-slate-500 leading-relaxed text-sm mb-6">
                    Maximizing natural light and usable space is the hallmark of
                    modern architecture. Glaz-Tech specializes in bespoke door
                    and partition systems...
                  </p>
                  <ul className="space-y-4 text-sm text-slate-600">
                    <li className="flex items-start gap-3">
                      <CheckCircle
                        className="text-cyan-600 shrink-0 mt-0.5"
                        size={20}
                      />
                      <span>
                        Our extensive collection of Sliding doors is designed to
                        meet every architectural challenge, providing smooth,
                        silent operation and exceptional security.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle
                        className="text-cyan-600 shrink-0 mt-0.5"
                        size={20}
                      />
                      <span>
                        Premium sliding glass patio doors create stunning
                        transitions between indoor and outdoor living areas,
                        flooding interiors with natural light.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* PREMIUM CTA - FULL CONTENT RESTORED */}
        <div className="relative w-full py-32 overflow-hidden bg-white">
          <div className="relative z-10 text-center px-6 max-w-7xl mx-auto">
            <p className="text-sm tracking-[0.4em] text-cyan-600 font-bold mb-4 uppercase">
              Let&apos;s Build Something Great
            </p>
            <h3 className="text-4xl sm:text-6xl font-light text-slate-900 mb-8 leading-tight">
              Ready to Start Your{" "}
              <span className="italic font-serif text-cyan-500">Project?</span>
            </h3>
            <p className="text-slate-500 max-w-2xl mx-auto mb-12 text-lg leading-relaxed">
              From concept to completion, our team delivers precision-engineered
              glass and aluminium solutions tailored to your vision.
            </p>
            <BlueCTA
              text="Get a Free Consultation"
              href="/contact-us"
              icon={<MoveUpRight size={18} />}
              className="px-12 py-5 scale-110"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
