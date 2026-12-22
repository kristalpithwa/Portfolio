"use client";

import React, { useState } from "react";
import AnimatedText from "@/components/ui/AnimatedText";
import HeroBackground from "@/components/common/HeroBackground";
import {
  FiArrowRight,
  FiCheck,
  FiCopy,
  FiLayers,
  FiCpu,
  FiSmartphone,
  FiDatabase,
  FiGlobe,
  FiTerminal,
  FiCheckCircle,
} from "react-icons/fi";
import { SiNextdotjs, SiFastapi, SiReact, SiSupabase } from "react-icons/si";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo, socialLinks } from "@/data/portfolioData";
import { useToast } from "@/components/ui/Toast";

type PreviewTab = "saas" | "api" | "mobile";

const previewTabs: { id: PreviewTab; label: string; icon: React.ElementType }[] = [
  { id: "saas", label: "Web SaaS", icon: FiGlobe },
  { id: "api", label: "API / AI", icon: FiCpu },
  { id: "mobile", label: "Mobile", icon: FiSmartphone },
];

const SystemPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PreviewTab>("saas");

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-[440px]"
    >
      {/* Main Window Card */}
      <div className="rounded-3xl bg-[#1E293B]/80 backdrop-blur-xl border border-white/[0.12] shadow-2xl shadow-black/40 overflow-hidden">
        {/* Window Chrome + Tabs */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#0F172A]/90 border-b border-white/[0.08]">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>

          <div
            className="flex items-center gap-1 bg-slate-800/70 p-1 rounded-xl border border-white/[0.06]"
            role="tablist"
            aria-label="Engineering focus preview"
          >
            {previewTabs.map(({ id, label, icon: Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                      : "text-slate-400 hover:text-slate-200 border border-transparent"
                  }`}
                >
                  <Icon size={12} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Panel Body */}
        <div className="p-5 min-h-[296px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {activeTab === "saas" && (
              <motion.div
                key="saas"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">
                      Production Architecture
                    </p>
                    <h3 className="text-lg font-bold text-[#F8FAFC] mt-0.5">
                      GST Analyzer SaaS
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
                    Multi-Tenant
                  </span>
                </div>

                {/* Architecture Flow */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { icon: SiNextdotjs, label: "Next.js", sub: "Dual Portal" },
                    { icon: SiFastapi, label: "FastAPI", sub: "Async Jobs" },
                    { icon: SiSupabase, label: "Supabase", sub: "Postgres" },
                  ].map(({ icon: Icon, label, sub }) => (
                    <div
                      key={label}
                      className="rounded-xl bg-[#0F172A]/80 border border-white/[0.08] p-3 text-center"
                    >
                      <Icon size={18} className="mx-auto text-[#F8FAFC] mb-1.5" />
                      <div className="text-xs font-semibold text-[#F8FAFC]">
                        {label}
                      </div>
                      <div className="text-[10px] text-slate-400">{sub}</div>
                    </div>
                  ))}
                </div>

                {/* Shipped Capabilities */}
                <div className="rounded-xl bg-[#0F172A]/70 border border-white/[0.06] p-3.5 space-y-2">
                  {[
                    "Business & CA firm role-based workspaces",
                    "Automated GSTR-2B vs. register reconciliation",
                    "Gemini AI risk explanations & ITC scoring",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 text-xs text-slate-300"
                    >
                      <FiCheckCircle
                        size={13}
                        className="text-cyan-400 shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "api" && (
              <motion.div
                key="api"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                    <FiTerminal size={13} className="text-cyan-400" />
                    <span>POST /api/v1/reconcile</span>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400">
                    200 OK
                  </span>
                </div>

                <pre className="rounded-xl bg-[#0F172A] border border-white/[0.08] p-3.5 text-[11px] leading-relaxed font-mono text-slate-300 overflow-x-auto">
                  <code>{`{
  "job": "gstr2b_audit",
  "engine": "pandas + gemini-2.5",
  "matched_invoices": 1482,
  "itc_risk_flagged": 14,
  "status": "completed",
  "auth": "supabase_rls"
}`}</code>
                </pre>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <div className="rounded-xl bg-[#0F172A]/80 border border-white/[0.06] p-2.5 flex items-center gap-2.5">
                    <FiDatabase size={15} className="text-cyan-400 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-[#F8FAFC]">
                        Row-Level Security
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Tenant-isolated SQL
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#0F172A]/80 border border-white/[0.06] p-2.5 flex items-center gap-2.5">
                    <FiLayers size={15} className="text-cyan-400 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-[#F8FAFC]">
                        Async Pipelines
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Excel / PDF / JSON
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "mobile" && (
              <motion.div
                key="mobile"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">
                      Cross-Platform Production
                    </p>
                    <h3 className="text-lg font-bold text-[#F8FAFC] mt-0.5">
                      iOS &amp; Android Apps
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
                    60 FPS
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-[#0F172A]/80 border border-white/[0.08] p-3">
                    <div className="text-[11px] text-slate-400">Shipped</div>
                    <div className="text-lg font-bold text-[#F8FAFC]">20+ Apps</div>
                    <div className="text-[10px] text-cyan-400 mt-0.5">
                      App Store &amp; Play
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#0F172A]/80 border border-white/[0.08] p-3">
                    <div className="text-[11px] text-slate-400">Open Source</div>
                    <div className="text-lg font-bold text-[#F8FAFC]">NPM Libs</div>
                    <div className="text-[10px] text-cyan-400 mt-0.5">
                      Auth &amp; Maps SDKs
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-[#0F172A]/70 border border-white/[0.06] p-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-slate-800 text-cyan-400">
                      <SiReact size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#F8FAFC]">
                        React Native + Expo
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Reanimated 3, TypeScript, Native Modules
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer Stack Strip */}
          <div className="mt-5 pt-3.5 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>5+ yrs production</span>
            <span className="text-cyan-400">Web · API · AI · Mobile</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const { hero } = personalInfo;
  const { copyEmailWithToast } = useToast();

  const handleCopyEmail = () => {
    copyEmailWithToast(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="min-h-[85vh] flex flex-col justify-center relative py-12 md:py-20">
      <HeroBackground />

      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[360px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(56,189,248,0.09) 0%, rgba(139,92,246,0.05) 50%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-14">
          {/* Left Text Column */}
          <div className="flex-1 text-center lg:text-left">
            {/* Status Pill — single subtle live indicator */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex justify-center lg:justify-start mb-6"
            >
              <div className="inline-flex items-center gap-2.5 bg-cyan-500/10 border border-cyan-500/25 rounded-full px-4 py-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
                </span>
                <span className="text-xs font-medium text-cyan-300 tracking-wide">
                  {personalInfo.statusBadge}
                </span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              className="font-display tracking-tight leading-[1.04] mb-5"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08 } },
              }}
            >
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#F8FAFC]"
              >
                {hero.headlinePrefix}
              </motion.span>
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"
              >
                {hero.headlineSuffix}
              </motion.span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.45 }}
              className="flex items-center justify-center lg:justify-start gap-3 mb-6"
            >
              <div className="h-[1px] w-8 bg-[#334155] hidden sm:block" />
              <div className="text-lg sm:text-xl text-slate-200 font-semibold tracking-tight">
                <AnimatedText text={hero.subheadline} delay={0.3} />
              </div>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.45 }}
              className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0 font-normal"
            >
              {hero.bio}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.35 }}
              className="flex flex-wrap gap-3.5 justify-center lg:justify-start mb-8 items-center"
            >
              <a
                href={hero.primaryCtaLink}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-full text-sm font-semibold shadow-lg shadow-cyan-500/20 transition-all duration-200 group cursor-pointer"
              >
                <span>{hero.primaryCtaText}</span>
                <FiArrowRight
                  className="group-hover:translate-x-0.5 transition-transform duration-200"
                  size={15}
                />
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-3 glass-card rounded-full text-[#F8FAFC] text-sm font-medium hover:bg-[#334155]/70 transition-colors duration-200 cursor-pointer"
                aria-label={`Copy ${personalInfo.name}'s email address`}
              >
                {copied ? (
                  <>
                    <FiCheck className="text-cyan-400" size={15} />
                    <span className="text-cyan-300 font-semibold">
                      Email Copied!
                    </span>
                  </>
                ) : (
                  <>
                    <FiCopy className="text-slate-400" size={15} />
                    <span>{hero.secondaryCtaText}</span>
                  </>
                )}
              </button>

              <a
                href={hero.contactCtaLink}
                className="inline-flex items-center gap-2 px-4 py-3 text-slate-300 hover:text-white text-sm font-medium transition-colors duration-200"
              >
                {hero.contactCtaText}
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75 }}
              className="flex items-center gap-3 justify-center lg:justify-start"
            >
              <span className="text-xs text-slate-400 font-medium mr-1">
                Find me on:
              </span>
              {socialLinks.map(({ href, icon: Icon, label, hover, target }) => {
                const isMail = href.startsWith("mailto:");
                return (
                  <a
                    key={label}
                    href={href}
                    target={target}
                    rel={target ? "noopener noreferrer" : undefined}
                    onClick={
                      isMail
                        ? () => {
                            copyEmailWithToast(personalInfo.email);
                          }
                        : undefined
                    }
                    aria-label={label}
                    className={`p-2.5 rounded-xl border border-white/[0.1] bg-[#1E293B]/60 text-slate-300 transition-colors duration-200 cursor-pointer ${hover}`}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right Layered System Preview */}
          <div className="w-full max-w-[440px] shrink-0">
            <SystemPreview />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
