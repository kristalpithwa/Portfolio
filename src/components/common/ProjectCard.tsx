"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  FiArrowUpRight,
  FiSmartphone,
  FiPackage,
  FiExternalLink,
  FiCode,
  FiGlobe,
} from "react-icons/fi";
import { SiApple, SiAndroid, SiReact, SiNextdotjs, SiFastapi } from "react-icons/si";
import { IconType } from "react-icons";
import { Project } from "@/types";

export interface PlatformInfo {
  icon: IconType;
  color: string;
  bg: string;
}

export const platformMap: Record<string, PlatformInfo> = {
  iOS: { icon: SiApple, color: "text-slate-200", bg: "bg-slate-800/80" },
  Android: { icon: SiAndroid, color: "text-emerald-400", bg: "bg-emerald-950/60" },
  "React-Native": { icon: SiReact, color: "text-cyan-400", bg: "bg-cyan-950/60" },
  "NPM Package": { icon: FiPackage, color: "text-rose-400", bg: "bg-rose-950/60" },
  "Web SaaS": { icon: FiGlobe, color: "text-cyan-400", bg: "bg-cyan-950/60" },
  "Next.js": { icon: SiNextdotjs, color: "text-white", bg: "bg-slate-800/80" },
  FastAPI: { icon: SiFastapi, color: "text-teal-400", bg: "bg-teal-950/60" },
};

const storeIconMap: Record<string, { icon: IconType; color: string; label: string }> = {
  appStore: { icon: SiApple, color: "text-slate-200", label: "App Store" },
  playStore: { icon: SiAndroid, color: "text-emerald-400", label: "Google Play" },
};

export interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const hasImages = project.images && project.images.length > 0;
  const isNpm = project.tags.includes("NPM Package");
  const isWebSaas = project.tags.includes("Web SaaS");

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="group relative flex flex-col justify-between glass-card rounded-3xl p-6 sm:p-7 border border-white/[0.1] hover:border-cyan-500/40 transition-colors duration-200"
    >
      <div>
        {/* Visual Preview Section */}
        {hasImages && isWebSaas ? (
          <div className="relative w-full h-56 sm:h-64 rounded-2xl bg-gradient-to-br from-slate-900 via-[#0d1428] to-slate-900 border border-white/[0.06] mb-6 overflow-hidden p-3 flex flex-col">
            <div className="flex items-center gap-1.5 pb-2 px-1">
              <span className="w-2 h-2 rounded-full bg-rose-500/80" />
              <span className="w-2 h-2 rounded-full bg-amber-500/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-[10px] font-mono text-slate-400 truncate">
                {project.link.replace(/^https?:\/\//, "")}
              </span>
            </div>
            <div className="relative flex-1 w-full rounded-xl overflow-hidden border border-white/10">
              <Image
                src={project.images[0]}
                alt={`${project.title} preview`}
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute bottom-3 left-3 bg-[#060b18]/85 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-1.5 z-30">
              <FiGlobe size={12} className="text-cyan-400" />
              <span className="text-[11px] font-semibold text-slate-200">
                Full-Stack AI SaaS
              </span>
            </div>
          </div>
        ) : hasImages ? (
          <div className="relative w-full h-56 sm:h-64 rounded-2xl bg-gradient-to-br from-slate-900 via-[#0d1428] to-slate-900 border border-white/[0.06] mb-6 overflow-hidden flex items-center justify-center p-4">
            {/* Ambient backlight */}
            <div className="absolute inset-0 bg-radial from-cyan-500/10 via-transparent to-transparent opacity-60 pointer-events-none" />

            {/* Multiple device preview cards */}
            <div className="relative flex items-center justify-center gap-3 w-full h-full">
              {project.images.slice(0, 3).map((img, idx) => (
                <div
                  key={idx}
                  className={`relative transition-transform duration-300 ${
                    idx === 0
                      ? "w-28 sm:w-32 h-48 sm:h-56 z-20 shadow-2xl shadow-black/80 rounded-2xl border-2 border-white/20 overflow-hidden group-hover:scale-105"
                      : idx === 1
                      ? "w-24 sm:w-28 h-40 sm:h-48 z-10 opacity-70 rounded-xl border border-white/10 overflow-hidden -rotate-6 group-hover:-rotate-8 group-hover:opacity-90 transition-all hidden sm:block"
                      : "w-24 sm:w-28 h-40 sm:h-48 z-10 opacity-70 rounded-xl border border-white/10 overflow-hidden rotate-6 group-hover:rotate-8 group-hover:opacity-90 transition-all hidden sm:block"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    fill
                    sizes="(max-width: 768px) 150px, 200px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Quick tag badge on image */}
            <div className="absolute bottom-3 left-3 bg-[#060b18]/85 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-1.5 z-30">
              <FiSmartphone size={12} className="text-cyan-400" />
              <span className="text-[11px] font-semibold text-slate-200">
                Mobile Production App
              </span>
            </div>
          </div>
        ) : isNpm ? (
          <div className="relative w-full h-44 rounded-2xl bg-[#090e1c] border border-white/[0.08] p-4 mb-6 font-mono text-xs overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-[10px] text-slate-400">
                npm package • TypeScript
              </span>
            </div>
            <div className="py-2 text-slate-300">
              <span className="text-cyan-400">$</span> npm install{" "}
              {project.title.toLowerCase().includes("linkedin")
                ? "@kristalpithwa/react-native-linkedin-login"
                : "react-native-open-street-map-view"}
            </div>
            <div className="text-[11px] text-emerald-400/90 flex items-center gap-1.5 bg-white/[0.03] px-2.5 py-1.5 rounded-lg border border-white/[0.04]">
              <FiCode size={13} className="text-cyan-400" />
              <span>Ready-to-use drop-in React Native component</span>
            </div>
          </div>
        ) : null}

        {/* Platforms */}
        <div className="flex flex-wrap gap-2 mb-3">
          {project.tags
            .filter((t) => platformMap[t])
            .map((tag) => {
              const { icon: Icon, color, bg } = platformMap[tag];
              return (
                <div
                  key={tag}
                  className={`flex items-center gap-1.5 ${bg} border border-white/[0.08] rounded-full px-2.5 py-1 text-xs font-medium`}
                >
                  <Icon size={12} className={color} />
                  <span className="text-slate-200">{tag}</span>
                </div>
              );
            })}
        </div>

        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors mb-2.5">
          {project.title}
        </h3>

        {/* Short Description */}
        <p className="text-slate-300 text-sm leading-relaxed mb-5 line-clamp-3">
          {project.shortDescription}
        </p>

        {/* Compact Architecture Strip for Full-Stack SaaS */}
        {isWebSaas && (
          <div className="mb-5 px-3 py-2 rounded-xl bg-[#0F172A]/80 border border-white/[0.08] text-[11px] font-mono text-slate-300 flex items-center gap-1.5 overflow-x-auto whitespace-nowrap">
            <span className="text-cyan-400">Stack:</span>
            <span>Next.js</span>
            <span className="text-slate-500">→</span>
            <span>FastAPI</span>
            <span className="text-slate-500">→</span>
            <span>Supabase</span>
            <span className="text-slate-500">→</span>
            <span>Gemini AI</span>
          </div>
        )}
      </div>

      {/* Footer Area: Tags and Links */}
      <div className="pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tags
            .filter((t) => !platformMap[t])
            .slice(0, 4)
            .map((tag, i) => (
              <span
                key={i}
                className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/[0.04] text-slate-300 border border-white/[0.08]"
              >
                {tag}
              </span>
            ))}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {project.storeLinks && (
            <>
              {project.storeLinks.appStore && (
                <a
                  href={project.storeLinks.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-slate-800/80 text-slate-200 hover:text-white border border-white/[0.08] hover:border-slate-500/30 transition-all group"
                  aria-label={`Open ${project.title} on App Store`}
                  title="Open on App Store"
                >
                  <SiApple size={14} className="group-hover:text-white transition-colors" />
                  <span className="text-xs font-medium hidden sm:inline">App Store</span>
                </a>
              )}
              {project.storeLinks.playStore && (
                <a
                  href={project.storeLinks.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-emerald-950/60 text-emerald-400 hover:text-emerald-200 border border-white/[0.08] hover:border-emerald-500/30 transition-all group"
                  aria-label={`Open ${project.title} on Google Play`}
                  title="Open on Google Play"
                >
                  <SiAndroid size={14} className="group-hover:text-emerald-200 transition-colors" />
                  <span className="text-xs font-medium hidden sm:inline">Google Play</span>
                </a>
              )}
            </>
          )}
          {project.link && !project.storeLinks && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-300 border border-white/[0.08] hover:border-cyan-500/30 transition-all"
              aria-label={`Open ${project.title} external link`}
              title="Open App Store / NPM"
            >
              <FiExternalLink size={16} />
            </a>
          )}
          <Link
            href={`/project/${project.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-black font-semibold text-xs hover:bg-cyan-300 transition-colors shadow-md"
          >
            <span>Details</span>
            <FiArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
