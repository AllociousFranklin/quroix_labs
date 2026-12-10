import React from "react";
import { faqData } from "../Main/faqData";

export const SchemaMarkup = () => {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://quroixlabs.com/#organization",
    "name": "Quroix Labs",
    "url": "https://quroixlabs.com",
    "logo": {
      "@type": "ImageObject",
      "url": "https://quroixlabs.com/images/quroix_logo.svg",
      "width": 512,
      "height": 512
    },
    "image": "https://quroixlabs.com/images/quroixlabs.png",
    "sameAs": [
      "https://linkedin.com/company/quroixlabs",
      "https://x.com/quroixlabs",
      "https://instagram.com/quroixlabs"
    ],
    "description": "Quroix Labs is an elite AI automation agency delivering engineering technology that moves business forward, autonomous AI agents, and intelligent workflow automation.",
    "foundingDate": "2024",
    "founders": [
      {
        "@type": "Person",
        "name": "Allocious Franklin R",
        "jobTitle": "CEO and Founder"
      }
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "43, Vivekanandhar Street, KK Nagar",
      "addressLocality": "Chennai",
      "addressRegion": "Tamil Nadu",
      "postalCode": "600078",
      "addressCountry": "IN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-6382696238",
      "contactType": "customer service",
      "email": "operations@quroixlabs.com",
      "availableLanguage": ["English"]
    },
    "knowsAbout": [
      "Artificial Intelligence",
      "AI Automation",
      "Autonomous AI Agents",
      "RAG Pipeline Architecture",
      "LLM Orchestration",
      "Enterprise Software Development",
      "Workflow Automation",
      "Custom Software Development"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://quroixlabs.com/#website",
    "name": "Quroix Labs",
    "url": "https://quroixlabs.com",
    "publisher": { "@id": "https://quroixlabs.com/#organization" },
    "description": "Engineering Technology That Moves Business Forward"
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://quroixlabs.com/#localbusiness",
    "name": "Quroix Labs",
    "url": "https://quroixlabs.com",
    "image": "https://quroixlabs.com/images/quroixlabs.png",
    "telephone": "+91-6382696238",
    "email": "operations@quroixlabs.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "43, Vivekanandhar Street, KK Nagar",
      "addressLocality": "Chennai",
      "addressRegion": "Tamil Nadu",
      "postalCode": "600078",
      "addressCountry": "IN"
    },
    "priceRange": "$$$$",
    "areaServed": [
      { "@type": "Country", "name": "India" },
      { "@type": "Country", "name": "United States" },
      { "@type": "Country", "name": "United Kingdom" },
      { "@type": "Country", "name": "United Arab Emirates" }
    ],
    "serviceType": [
      "AI Automation",
      "Custom Software Development",
      "Intelligent Workflow Design",
      "Autonomous AI Agent Development"
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
    </>
  );
};

export const HomePageSchema = () => {
  const flowPilotSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "FlowPilot Engine",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Cloud-based",
    "description": "Proprietary AI orchestration engine designed by Quroix Labs for complex enterprise workflow automation and multi-agent coordination. Handles legacy SOAP/REST APIs, SQL databases, and enterprise systems via secure, low-latency orchestration layers.",
    "creator": { "@id": "https://quroixlabs.com/#organization" }
  };

  const agentCoreSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "AgentCore Framework",
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "Agnostic",
    "description": "Enterprise-grade framework by Quroix Labs for building, deploying, and scaling autonomous AI agents within secure corporate environments. Supports multi-agent coordination and SOC2-aligned data governance.",
    "creator": { "@id": "https://quroixlabs.com/#organization" }
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "AI Integration & Automation",
    "provider": { "@id": "https://quroixlabs.com/#organization" },
    "description": "Quroix Labs provides custom AI software development, intelligent workflow automation, enterprise RAG pipeline architecture, and autonomous agent deployment for businesses worldwide.",
    "areaServed": "Global",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "AI Automation Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Autonomous AI Agent Development",
            "description": "Custom design, development, and deployment of autonomous AI agents that handle complex business tasks with minimal human oversight."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Enterprise AI Architecture",
            "description": "End-to-end AI system architecture including RAG pipelines, LLM orchestration, and multi-agent coordination for enterprise environments."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Intelligent Workflow Automation",
            "description": "Custom workflow design and automation using the FlowPilot engine to eliminate manual processes and reduce operational overhead."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "High-Performance Web Development",
            "description": "Enterprise-grade websites and web applications built with Next.js, React, and Three.js for maximum performance and conversion."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Custom Software Development",
            "description": "Tailored internal tools and platforms designed around how your business actually operates, not generic off-the-shelf solutions."
          }
        }
      ]
    }
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How Quroix Labs Builds AI Automation Systems",
    "description": "Our proven process for deploying enterprise AI automation — from discovery to production-ready systems in 4-8 weeks.",
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": "Discovery & Workflow Mapping",
        "text": "We analyze your existing business processes, identify automation opportunities, and map out the optimal AI integration points."
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": "Architecture Design",
        "text": "Our engineers design the system architecture, selecting the right AI models, orchestration layers, and integration patterns for your specific needs."
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": "Agent Development & Training",
        "text": "We build and train autonomous AI agents using the AgentCore Framework, implementing custom RAG pipelines and LLM orchestration layers."
      },
      {
        "@type": "HowToStep",
        "position": 4,
        "name": "Integration & Testing",
        "text": "The system is integrated with your existing tools and thoroughly tested in staging environments to ensure reliability and accuracy."
      },
      {
        "@type": "HowToStep",
        "position": 5,
        "name": "Production Deployment & Monitoring",
        "text": "We deploy the automation to production with real-time monitoring, achieving production readiness in 4-8 weeks from initial discovery."
      }
    ],
    "totalTime": "P8W"
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(flowPilotSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(agentCoreSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
};
