"use client";
import React from "react";

const STEP_COLORS = [
  { start: "#d97706", end: "#c2410c" }, // 1: Amber -> Burnt Orange
  { start: "#be123c", end: "#9d174d" }, // 2: Crimson -> Rose
  { start: "#7e22ce", end: "#5b21b6" }, // 3: Purple -> Violet
  { start: "#1d4ed8", end: "#1e40af" }, // 4: Royal Blue -> Indigo
  { start: "#0f766e", end: "#059669" }, // 5: Teal -> Emerald
  { start: "#16a34a", end: "#84cc16" }, // 6: Green -> Lime
];

export const CaseStudyTimeline = ({
  title = "How We Built It",
  subtitle = "A step-by-step execution timeline from initial discovery to measurable business impact.",
  steps = [],
}) => {
  return (
    <section className="cs-timeline-section" aria-label="Project execution timeline">
      <div className="cs-timeline-header">
        <span className="cs-timeline-eyebrow">Execution Roadmap</span>
        <h2 className="subheadline white">{title}</h2>
        <p className="description grey cs-timeline-subtitle">{subtitle}</p>
      </div>

      <div className="cs-timeline-track">
        {steps.map((step, index) => {
          const isLeft = index % 2 === 0; // 1, 3, 5 on left; 2, 4, 6 on right
          const color = STEP_COLORS[index % STEP_COLORS.length];
          const isFirst = index === 0;
          const isLast = index === steps.length - 1;

          return (
            <div
              key={step.title}
              className={`cs-timeline-row ${isLeft ? "cs-timeline-row--left" : "cs-timeline-row--right"}`}
              style={{
                "--step-start": color.start,
                "--step-end": color.end,
              }}
            >
              {/* Left column */}
              <div className="cs-timeline-col cs-timeline-col--left">
                {isLeft && (
                  <div className="cs-timeline-card-group cs-timeline-card-group--left">
                    <div className="cs-timeline-card">
                      {step.phase && <span className="cs-timeline-phase">{step.phase}</span>}
                      <h3 className="cs-timeline-card-title">{step.title}</h3>
                      <p className="cs-timeline-card-desc">{step.description}</p>
                    </div>
                    <svg className="cs-timeline-wave cs-timeline-wave--left" viewBox="0 0 120 24" fill="none" aria-hidden="true">
                      <path
                        d="M2 12 C 14 2, 26 2, 38 12 C 50 22, 62 22, 74 12 C 86 2, 98 2, 118 12"
                        stroke={color.start}
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <circle cx="4" cy="12" r="4" fill={color.start} />
                    </svg>
                  </div>
                )}
              </div>

              {/* Center S-curve spine & node */}
              <div className="cs-timeline-center">
                <div
                  className={`cs-timeline-arc ${
                    isLeft ? "cs-timeline-arc--right" : "cs-timeline-arc--left"
                  } ${isFirst ? "cs-timeline-arc--first" : ""} ${isLast ? "cs-timeline-arc--last" : ""}`}
                />
                <div className="cs-timeline-node">
                  <div className="cs-timeline-node-inner">
                    <span>{index + 1}</span>
                  </div>
                </div>
              </div>

              {/* Right column */}
              <div className="cs-timeline-col cs-timeline-col--right">
                {!isLeft && (
                  <div className="cs-timeline-card-group cs-timeline-card-group--right">
                    <svg className="cs-timeline-wave cs-timeline-wave--right" viewBox="0 0 120 24" fill="none" aria-hidden="true">
                      <path
                        d="M2 12 C 22 2, 34 2, 46 12 C 58 22, 70 22, 82 12 C 94 2, 106 2, 118 12"
                        stroke={color.start}
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <circle cx="116" cy="12" r="4" fill={color.start} />
                    </svg>
                    <div className="cs-timeline-card">
                      {step.phase && <span className="cs-timeline-phase">{step.phase}</span>}
                      <h3 className="cs-timeline-card-title">{step.title}</h3>
                      <p className="cs-timeline-card-desc">{step.description}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
