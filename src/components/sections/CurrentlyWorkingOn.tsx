"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FiExternalLink,
  FiCheckCircle,
  FiZap,
  FiArrowUpRight,
} from "react-icons/fi";
import { currentlyWorkingOnSection } from "@/data/portfolioData";

const CurrentlyWorkingOn: React.FC = () => {
  const {
    sectionTag,
    subtitleTag,
    title,
    highlight,
    projectName,
    tagline,
    description,
    url,
    status,
    image,
    highlights,
    techStack,
  } = currentlyWorkingOnSection;

  return (
    <>
      <div className="section-divider">
        <span>{sectionTag}</span>
      </div>

      <section className="mb-20" aria-label="Currently Working On">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-2">
            {subtitleTag}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            {title}{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              {highlight}
            </span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="group glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8 md:p-10 border border-white/[0.08] hover:border-cyan-500/30 transition-all duration-300"
        >
          {/* Ambient background glow */}
          <div className="absolute -top-28 -right-28 w-72 h-72 bg-gradient-to-br from-cyan-500/20 via-blue-500/15 to-purple-500/10 rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gradient-to-tr from-emerald-500/10 via-cyan-500/10 to-transparent rounded-full blur-3xl opacity-40 pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-5">
              {/* Live status pill */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-emerald-500/25 shadow-inner">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                <span className="text-xs font-semibold text-emerald-300 tracking-wide">
                  {status}
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1.5">
                  {projectName}
                </h3>
                <p className="text-sm sm:text-base font-medium text-cyan-400">
                  {tagline}
                </p>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {description}
              </p>

              {/* Core Focus Areas */}
              <ul className="space-y-2.5 pt-1">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <FiCheckCircle
                      size={16}
                      className="text-cyan-400 shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 pt-1">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.05] border border-white/[0.08] text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <div className="pt-2">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 hover:brightness-110 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <FiZap size={15} />
                  <span>Visit gstanalyzer.com</span>
                  <FiExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Right Content - Website Preview */}
            <div className="lg:col-span-6">
              {image && (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-2xl overflow-hidden border border-white/[0.1] bg-slate-900/70 shadow-2xl group/preview hover:border-cyan-400/40 transition-colors duration-300"
                  aria-label={`Preview of ${projectName}`}
                >
                  {/* Browser chrome bar */}
                  <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-white/[0.07]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                    </div>
                    <span className="text-[11px] font-medium text-slate-400 truncate max-w-[180px] sm:max-w-none">
                      www.gstanalyzer.com
                    </span>
                    <FiArrowUpRight
                      size={14}
                      className="text-slate-400 group-hover/preview:text-cyan-400 transition-colors"
                    />
                  </div>
                  <div className="relative overflow-hidden">
                    <Image
                      src={image}
                      alt={`${projectName} website preview`}
                      width={1280}
                      height={720}
                      className="w-full h-auto object-cover group-hover/preview:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default CurrentlyWorkingOn;
