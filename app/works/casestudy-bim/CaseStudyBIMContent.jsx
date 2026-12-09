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
  { phase: "Phase 01 · Discovery", title: "CAD & BIM Data Mapping", description: "Audited multi-layered Revit and CAD metadata structures to identify high-friction lookup tasks." },
  { phase: "Phase 02 · Architecture", title: "AgentCore & RAG Design", description: "Architected a stateful multi-agent RAG pipeline with strict, SOC2-aligned data access boundaries." },
  { phase: "Phase 03 · Build", title: "LangGraph Agent Workflows", description: "Implemented specialized retrieval and validation agents for instant natural-language querying." },
  { phase: "Phase 04 · Experience", title: "3D Studio Showcase", description: "Crafted an interactive digital presence highlighting complex architectural engineering capabilities." },
  { phase: "Phase 05 · Validation", title: "Precision Benchmarking", description: "Evaluated retrieval accuracy across thousands of technical drawings and structural specifications." },
  { phase: "Phase 06 · Impact", title: "3.5x Faster AI Rollout", description: "Achieved 90% accuracy in conversational BIM analysis and 3.5x faster production deployment ROI." },
];

gsap.registerPlugin(SplitText, ScrollTrigger, TextPlugin);

const CaseStudyBIMContent = () => {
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
          <h1 className="casestudy-title white" ref={titleRef}>BIM Engineering Studio</h1>
        </div>

        <div className="casestudy-hero">
          <div className="casestudy-hero-image-wrapper">
            <Image src="/mockups/trielement.webp" ref={imageRef} className="casestudy-hero-image" alt="BIM Engineering Studio case study visualization"  width={1920} height={1080} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 50vw" />
          </div>
        </div>

        <div className="casestudy-info">
          <div className="casestudy-info-left">
            <div className="casestudy-info-left-top">
              <p className="casestudy-info-label">Executive Summary</p>
              <h2 className="small-subheadline white" ref={descriptionRef}>We architected a secure, multi-agent orchestration layer for BIM Engineering Studio, enabling real-time analysis of Building Information Modeling data. Utilizing the AgentCore Framework, we deployed custom RAG pipelines that allow architects and engineers to query complex CAD datasets via natural language, drastically reducing information retrieval time.</h2>
            </div>
            <div className="casestudy-info-metrics">
              <div className="casestudy-info-metric">
                <span className="casestudy-info-metric-value">3.5x</span>
                <span className="casestudy-info-metric-label">Faster Production AI Rollout</span>
              </div>
              <div className="casestudy-info-metric">
                <span className="casestudy-info-metric-value">90%</span>
                <span className="casestudy-info-metric-label">Conversational Retrieval Accuracy</span>
              </div>
            </div>
            <div className="casestudy-info-left-footer">
              <div className="casestudy-info-tags">
                <span className="casestudy-info-tag">AgentCore Framework</span>
                <span className="casestudy-info-tag">LangGraph</span>
                <span className="casestudy-info-tag">Custom RAG</span>
                <span className="casestudy-info-tag">BIM / CAD</span>
              </div>
              <a href="https://www.studiotrielement.com/" target="_blank" rel="noopener noreferrer" className="casestudy-info-live-link">
                Visit Live Project ↗
              </a>
            </div>
          </div>
          <div className="casestudy-info-right">
            <div className="casestudy-info-item" ref={casestudyCenterRef1}>
              <p className="casestudy-info-label">Industrial Context</p>
              <p className="casestudy-info-value">Intelligent 3D visualization and cognitive data retrieval for architectural engineering.</p>
            </div>
            <div className="casestudy-info-item" ref={casestudyCenterRef2}>
              <p className="casestudy-info-label">Technical Complexity</p>
              <p className="casestudy-info-value">Scaling multi-agent coordination to handle high-dimensional CAD/BIM metadata and ensuring SOC2-aligned data governance.</p>
            </div>
            <div className="casestudy-info-item" ref={casestudyCenterRef3}>
              <p className="casestudy-info-label">Architectural Blueprint</p>
              <p className="casestudy-info-value">Deployment of the AgentCore Framework integrated with LangGraph for complex, stateful multi-agent workflows.</p>
            </div>
            <div className="casestudy-info-item" ref={casestudyCenterRef4}>
              <p className="casestudy-info-label">Measurable ROI</p>
              <p className="casestudy-info-value">3.5x Faster ROI on Production AI Rollouts and 90% accuracy in conversational data analysis.</p>
            </div>
          </div>
        </div>

        <CaseStudyTimeline
          title="How We Built BIM Engineering Studio"
          subtitle="Scaling architectural precision from raw CAD metadata to conversational AI workflows."
          steps={TIMELINE_STEPS}
        />

        <div className="casestudy-gallery">
          <div className="casestudy-gallery-full" ref={casestudyImageRef1}>
            <Image src="/mockups/trielement.webp" className="casestudy-gallery-image" alt="BIM Engineering Studio full desktop website view"  width={1920} height={1080} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 50vw" />
          </div>
          <div className="casestudy-gallery-half" ref={casestudyImageRef2}>
            <Image src="/images/test18.webp" className="casestudy-gallery-image" alt="BIM Engineering Studio architectural workflow interface"  width={1920} height={1080} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 50vw" />
          </div>
          <div className="casestudy-gallery-half" ref={casestudyImageRef3}>
            <Image src="/images/test19.webp" className="casestudy-gallery-image" alt="BIM Engineering Studio grid system and data visualization"  width={1920} height={1080} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 50vw" />
          </div>
        </div>
      </article>
      <SectionFooter />
    </ReactLenis>
  );
};

export default CaseStudyBIMContent;
