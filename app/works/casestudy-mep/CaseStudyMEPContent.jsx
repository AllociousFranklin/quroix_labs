"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ReactLenis } from 'lenis/react'
import { SectionFooter } from "../../Main/SectionFooter";
import gsap from "gsap";
import { TextPlugin } from 'gsap/TextPlugin';
import { SplitText } from "gsap/all";
import { ScrollTrigger } from "gsap/all";
import { ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from 'next/navigation';
import { CaseStudyTimeline } from "../CaseStudyTimeline";

const TIMELINE_STEPS = [
  { phase: "Phase 01 · Discovery", title: "MEP Workflow Audit", description: "Mapped manual bid review, RFP parsing, and engineering handoff bottlenecks across regional offices." },
  { phase: "Phase 02 · Architecture", title: "FlowPilot Blueprint", description: "Designed an autonomous document ingestion pipeline connecting legacy BIM specs with LLM extraction." },
  { phase: "Phase 03 · Build", title: "Custom n8n Orchestration", description: "Built secure, role-scoped n8n nodes to parse unstructured PDFs, schedules, and compliance sheets." },
  { phase: "Phase 04 · Integration", title: "Web Platform & Quote Flow", description: "Launched a high-conversion web platform with instant project intake synced to internal engineering queues." },
  { phase: "Phase 05 · Validation", title: "Accuracy & Latency Testing", description: "Stress-tested spec extraction against historical bids to guarantee precision and zero missed deliverables." },
  { phase: "Phase 06 · Impact", title: "30% Faster Bid Turnaround", description: "Cut technical bid response latency by 30% and drove a 40% increase in qualified global inquiries." },
];

gsap.registerPlugin(SplitText, ScrollTrigger, TextPlugin);

const CaseStudyMEPContent = () => {
  const router = useRouter();
  const pathname = usePathname();
  let isAnimating = false;

  const handleNavigate = (path) => {
    if (pathname === path || isAnimating) return;
    router.prefetch(path);
    isAnimating = true;
    const event = new CustomEvent('startAnimation');
    window.dispatchEvent(event);
    setTimeout(() => {
      router.push(path);
      isAnimating = false;
    }, 750);
  };

  const titleRef = useRef();
  const descriptionRef = useRef();
  const navRef = useRef();
  
  const casestudyCenterRef1 = useRef();
  const casestudyCenterRef2 = useRef();
  const casestudyCenterRef3 = useRef();
  const casestudyCenterRef4 = useRef();
  
  const casestudyImageRef1 = useRef();
  const casestudyImageRef2 = useRef();
  const casestudyImageRef3 = useRef();

  const imageRef = useRef();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const titleSplit = new SplitText(titleRef.current, { type: "words, chars" });
    gsap.to(titleRef.current, { opacity: 1 })
    gsap.fromTo(titleSplit.chars, { filter: 'blur(8px)', yPercent: 75, opacity: 0, rotateX: -90 }, { delay: 0.2, rotateX: 0, opacity: 1, filter: 'blur(0px)', yPercent: 0, stagger: 0.02, ease: 'power2.out'});

    gsap.fromTo(navRef.current, { opacity: 0, x: -20 }, { delay: 0.1, opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' });

    gsap.fromTo(imageRef.current, { scale: 1.1, yPercent: -5 }, { scale: 1.1, yPercent: 15, ease: 'none', scrollTrigger: { trigger: ".casestudy-hero", start: "top bottom", end: "bottom top", scrub: true} })

    const split = new SplitText(descriptionRef.current, { type: "words" });
    gsap.fromTo(split.words, { opacity: 0, y: 20 }, { ease: 'power2.out', opacity: 1, y: 0, stagger: 0.01, scrollTrigger: { trigger: descriptionRef.current, start: 'top 85%' } });    

    const infoItems = [casestudyCenterRef1, casestudyCenterRef2, casestudyCenterRef3, casestudyCenterRef4];
    infoItems.forEach((item, i) => {
        gsap.fromTo(item.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, delay: i * 0.1, ease: 'power2.out', scrollTrigger: { trigger: item.current, start: "top 85%" } });
    });

    gsap.fromTo(casestudyImageRef1.current, { opacity: 0, scale: 0.95 }, { ease: 'power2.out', opacity: 1, scale: 1, duration: 1, scrollTrigger: { trigger: casestudyImageRef1.current, start: "top 85%" } });
    gsap.fromTo(casestudyImageRef2.current, { opacity: 0, scale: 0.95 }, { ease: 'power2.out', opacity: 1, scale: 1, duration: 1, scrollTrigger: { trigger: casestudyImageRef2.current, start: "top 85%" } });
    gsap.fromTo(casestudyImageRef3.current, { opacity: 0, scale: 0.95 }, { ease: 'power2.out', opacity: 1, scale: 1, duration: 1, scrollTrigger: { trigger: casestudyImageRef3.current, start: "top 85%" } });
  }, [])

  return (
    <ReactLenis root>
      <article className="casestudy">
        <div className="casestudy-header">
          <div className="casestudy-navigation" onClick={() => handleNavigate('/works')} ref={navRef}>
            <ArrowLeft className="casestudy-navigation-icon" />
            <p className="small-description white">Back to Works</p>
          </div>
          <h1 className="casestudy-title white" ref={titleRef}>MEP Design Consultants</h1>
        </div>

        <div className="casestudy-hero">
          <div className="casestudy-hero-image-wrapper">
            <Image src="/mockups/trielementdesign.webp" ref={imageRef} className="casestudy-hero-image" alt="MEP Design Consultants case study visualization"  width={1920} height={1080} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 50vw" />
          </div>
        </div>

        <div className="casestudy-info">
          <div className="casestudy-info-left">
            <div className="casestudy-info-left-top">
              <p className="casestudy-info-label">Executive Summary</p>
              <h2 className="small-subheadline white" ref={descriptionRef}>We deployed a high-performance cognitive infrastructure for MEP Design Consultants, integrating autonomous workflows into their engineering pipeline. By leveraging the FlowPilot engine, we automated the processing of technical specifications, reducing manual data entry and accelerating project delivery for their global client base.</h2>
            </div>
            <div className="casestudy-info-metrics">
              <div className="casestudy-info-metric">
                <span className="casestudy-info-metric-value">30%</span>
                <span className="casestudy-info-metric-label">Faster Technical Bid Response</span>
              </div>
              <div className="casestudy-info-metric">
                <span className="casestudy-info-metric-value">40%</span>
                <span className="casestudy-info-metric-label">Increase in Global Inquiries</span>
              </div>
            </div>
            <div className="casestudy-info-left-footer">
              <div className="casestudy-info-tags">
                <span className="casestudy-info-tag">FlowPilot Engine</span>
                <span className="casestudy-info-tag">n8n Orchestration</span>
                <span className="casestudy-info-tag">LLM Spec Parsing</span>
                <span className="casestudy-info-tag">Next.js</span>
              </div>
              <a href="https://trielementdesign.com/" target="_blank" rel="noopener noreferrer" className="casestudy-info-live-link">
                Visit Live Project ↗
              </a>
            </div>
          </div>
          <div className="casestudy-info-right">
            <div className="casestudy-info-item" ref={casestudyCenterRef1}>
              <p className="casestudy-info-label">Industrial Context</p>
              <p className="casestudy-info-value">Automating global MEP engineering workflows and technical bid processing.</p>
            </div>
            <div className="casestudy-info-item" ref={casestudyCenterRef2}>
              <p className="casestudy-info-label">Technical Complexity</p>
              <p className="casestudy-info-value">Integrating legacy BIM data structures with modern LLM orchestration layers to handle unstructured engineering specifications.</p>
            </div>
            <div className="casestudy-info-item" ref={casestudyCenterRef3}>
              <p className="casestudy-info-label">Architectural Blueprint</p>
              <p className="casestudy-info-value">Deployment of the Quroix Labs FlowPilot engine orchestrated with custom n8n nodes for secure document processing.</p>
            </div>
            <div className="casestudy-info-item" ref={casestudyCenterRef4}>
              <p className="casestudy-info-label">Measurable ROI</p>
              <p className="casestudy-info-value">30% reduction in technical bid response latency and a 40% increase in global lead inquiries.</p>
            </div>
          </div>
        </div>

        <CaseStudyTimeline
          title="How We Engineered MEP Design Consultants"
          subtitle="From auditing manual bid pipelines to deploying autonomous engineering workflows."
          steps={TIMELINE_STEPS}
        />

        <div className="casestudy-gallery">
          <div className="casestudy-gallery-full" ref={casestudyImageRef1}>
            <Image src="/mockups/trielementdesign.webp" className="casestudy-gallery-image" alt="MEP Design Consultants full desktop website view"  width={1920} height={1080} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 50vw" />
          </div>
          <div className="casestudy-gallery-half" ref={casestudyImageRef2}>
            <Image src="/images/test14.webp" className="casestudy-gallery-image" alt="MEP Design Consultants technical page layout"  width={1920} height={1080} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 50vw" />
          </div>
          <div className="casestudy-gallery-half" ref={casestudyImageRef3}>
            <Image src="/images/test17.webp" className="casestudy-gallery-image" alt="MEP Design Consultants mobile responsive experience"  width={1920} height={1080} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 50vw" />
          </div>
        </div>
      </article>
      <SectionFooter />
    </ReactLenis>
  );
};

export default CaseStudyMEPContent;
