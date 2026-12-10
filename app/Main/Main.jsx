"use client";

import Image from "next/image";
import { ReactLenis } from 'lenis/react'
import { SectionHero } from "./SectionHero";
import dynamic from 'next/dynamic';

const SectionFooter = dynamic(() => import("./SectionFooter").then((mod) => mod.SectionFooter));
const SectionTestimonials = dynamic(() => import("./SectionTestimonials").then((mod) => mod.SectionTestimonials));
const SectionTechstack = dynamic(() => import("./SectionTechstack").then((mod) => mod.SectionTechstack));
const SectionFlower = dynamic(() => import("./SectionFlower").then((mod) => mod.SectionFlower), { ssr: false });
const SectionServices = dynamic(() => import("./SectionServices").then((mod) => mod.SectionServices));
const SectionProjects = dynamic(() => import("./SectionProjects").then((mod) => mod.SectionProjects));
const SectionProjectsMobile = dynamic(() => import("./SectionProjectsMobile").then((mod) => mod.SectionProjectsMobile));
const SectionKPI = dynamic(() => import("./SectionKPI").then((mod) => mod.SectionKPI));
const SectionFAQ = dynamic(() => import("./SectionFAQ").then((mod) => mod.SectionFAQ));

import "./main.css";

const Main = () => {
  return (
    <ReactLenis root>
      <SectionHero />

      <div className="border-padding">
        <div className="section-border"></div>
      </div>
      <SectionServices />
      <div className="normal-padding" />
      <SectionProjects />
      <SectionProjectsMobile />
      <div className="normal-padding" />
      <SectionTechstack />
      <div className="normal-padding" />
      <SectionTestimonials />
      <div className="normal-padding" />
      <SectionKPI />
      <div className="normal-padding" />
      <SectionFAQ />
      <div className="normal-padding" />
      <SectionFlower />
      <div className="normal-padding" />
      <SectionFooter />
    </ReactLenis>
  );
};

export default Main;
