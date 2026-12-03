"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";
import type { Project } from "../types/portfolio";

const PROJECT_ORDER = ["codecollab", "endloop", "codeclash", "lingua", "chess-platform"];

type Props = {
  density?: "gui" | "cli";
};

export default function ProjectsLog({ density = "gui" }: Props) {
  const { projects } = usePortfolio();
  const orderedProjects = [...projects].sort((a, b) => {
    const aOrder = PROJECT_ORDER.indexOf(a.id);
    const bOrder = PROJECT_ORDER.indexOf(b.id);
    return (aOrder === -1 ? PROJECT_ORDER.length : aOrder) -
      (bOrder === -1 ? PROJECT_ORDER.length : bOrder);
  });
  const isCli = density === "cli";

  return (
    <div className="relative">
      {orderedProjects.map((project, index) => {
        const isLast = index === orderedProjects.length - 1;

        return (
          <div
            key={project.id}
            id={`project-${project.id}`}
            className={
              isCli ? "grid grid-cols-[20px_1fr] gap-6" : "reveal-item flex gap-6 md:gap-9"
            }
          >
            <div className={`flex shrink-0 flex-col items-center ${isCli ? "w-5 pt-1" : "w-4 pt-2.5"}`}>
              <span
                className={
                  isCli
                    ? "h-3 w-3 shrink-0 rounded-full border-2 border-[#ffddc0] bg-[#ffddc0]"
                    : "h-2 w-2 shrink-0 rounded-full bg-[#ffddc0]"
                }
              />
              {!isLast && (
                <div
                  className={
                    isCli
                      ? "mt-2 min-h-[20px] w-[2px] flex-1 bg-[#222]"
                      : "mt-2 w-px flex-1 bg-[#242428]"
                  }
                />
              )}
            </div>

            <div className={`min-w-0 flex-1 ${isLast ? "pb-4" : isCli ? "pb-14 md:pb-16" : "pb-24 md:pb-28"}`}>
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span
                  className={
                    isCli
                      ? "text-[16px] font-bold text-[#ffddc0]"
                      : "text-[19px] font-semibold tracking-tight text-[#ffddc0] md:text-[20px]"
                  }
                >
                  {project.name}
                </span>
                <span className={isCli ? "text-[12px] text-[#555]" : "text-[13px] text-[#7c7c85]"}>
                  {project.date}
                </span>
                {project.head && (
                  <span
                    className={
                      isCli
                        ? "border border-[rgba(63,185,80,0.27)] bg-[#1a1a2e] px-2 py-0.5 text-[12px] text-[#3fb950]"
                        : "border border-[#3fb95044] px-2 py-0.5 text-[10px] tracking-[0.14em] text-[#3fb950]"
                    }
                  >
                    HEAD
                  </span>
                )}
              </div>

              <div id={`project-panel-${project.id}`}>
                {isCli ? (
                  <ProjectExpandedCli project={project} />
                ) : (
                  <ProjectExpandedGui project={project} />
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ProjectExpandedGui({ project }: { project: Project }) {
  const specRows = [
    { label: "client", value: project.highlights[0] ?? project.excerpt },
    { label: "server", value: project.stack[0] ?? "—" },
    { label: "infra", value: project.stack.slice(1, 3).join(" + ") || "—" },
    { label: "built", value: project.stack.join(" · ").toLowerCase() },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start lg:gap-12">
      <div
        className="relative max-h-[500px] w-full overflow-hidden bg-[#0a0a0b]"
        style={{ aspectRatio: project.imageAspectRatio ?? 16 / 9 }}
      >
        <Image
          src={project.image}
          alt={`${project.name.replace("feat: ", "")} project preview`}
          sizes="(max-width: 1023px) 100vw, 50vw"
          fill
          className="object-contain"
        />
      </div>
      <div className="min-w-0">
        <p className="mb-7 max-w-[50ch] font-sans text-[16px] leading-[1.85] text-[#c8c8ce]">
          {project.excerpt}
        </p>
        <div className="space-y-3.5 border-t border-[#1e1e22] pt-5 text-[13px]">
          {specRows.map((row) => (
            <div key={row.label} className="grid grid-cols-[72px_1fr] gap-4">
              <span className="text-[#7c7c85]">{row.label}</span>
              <span className="font-sans leading-relaxed text-[#a8a8ad]">{row.value}</span>
            </div>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          {project.links.map((link, index) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className={
                index === 0
                  ? "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap border border-[#ffddc0] px-5 py-2.5 text-[13px] leading-none text-[#ffddc0] transition-all duration-100 hover:bg-[#ffddc0] hover:text-[#0a0a0a]"
                  : "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap border border-[#333] px-5 py-2.5 text-[13px] leading-none text-[#a8a8ad] transition-all duration-100 hover:border-[#c3c7f4] hover:text-[#c3c7f4]"
              }
            >
              {link.label} <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectExpandedCli({ project }: { project: Project }) {
  return (
    <div className="grid items-stretch gap-6 md:grid-cols-[minmax(240px,0.8fr)_minmax(320px,1.2fr)]">
      <div className="relative h-full min-h-[170px] overflow-hidden border border-[#222] bg-[#111]">
        <Image
          src={project.image}
          alt={`${project.name.replace("feat: ", "")} project preview`}
          fill
          sizes="(max-width: 768px) 100vw, 40vw"
          className="object-cover"
        />
      </div>
      <div className="flex h-full min-w-0 flex-col">
        <p className="mb-4 text-[13px] leading-relaxed text-[#888]">{project.excerpt}</p>
        <div className="mb-4 flex flex-wrap gap-1">
          {project.stack.map((s) => (
            <span key={s} className="border border-[#333] px-2 py-0.5 text-[12px] text-[#c3c7f4]">
              [{s}]
            </span>
          ))}
        </div>
        <div className="mb-4 space-y-1 text-[13px] text-[#888]">
          {project.description.split(". ").map((line) => (
            <p key={line} className="leading-[19px]">
              {line}
              {!line.endsWith(".") && "."}
            </p>
          ))}
        </div>
        <div className="mb-4 space-y-1 text-[13px] text-[#6f737d]">
          {project.highlights.map((highlight) => (
            <p key={highlight} className="leading-[18px]">
              - {highlight}
            </p>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[12px]">
          {project.links.map((l, index) => (
            <a
              key={l.label}
              href={l.url}
              target="_blank"
              rel="noreferrer"
              className={
                index === 0
                  ? "inline-flex min-h-10 items-center justify-center whitespace-nowrap border border-[#ffddc0] px-4 py-2 text-[#ffddc0] transition-all duration-200 hover:bg-[#ffddc0] hover:text-[#0a0a0a]"
                  : "inline-flex min-h-10 items-center justify-center whitespace-nowrap border border-[#333] px-4 py-2 text-[#a8a8ad] transition-all duration-200 hover:border-[#c3c7f4] hover:text-[#c3c7f4]"
              }
            >
              → {l.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
