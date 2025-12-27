"use client";
import React from "react";
import { StickyScroll } from "../components/ui/sticky-scroll-reveal";


const content = [
  {
    title: "About Us",
    description:
      "MK Industries is a trusted manufacturer and exporter with over 30 years of manufacturing experience across multiple product categories. A key strength of our operations is our fully equipped in-house tool room, featuring a wide range of advanced machines, enabling complete control over tooling, development, customization, and quality consistency.",
    content: (
      <div
        className="flex h-[40vh] w-[50vw] ">
        <img src="/about1.jpeg" className="" />
      </div>
    ),
  },
  {
    title: "Owning our personal tool room allows us to:",
    description:
      `Develop and modify tools quickly ${<br/>} Maintain strict quality standards Support customized and bulk orders Reduce lead time and dependency on third parties`,
    content: (
      <div className="flex h-full w-full  text-white">
        <img src="/cr1.jpg" className="" />
      </div>
    ),
  },
  {
    title: "Infrastructure & Export Excellence",
    description:
      "Our facility is a hub of innovation, powered by a dedicated workforce of skilled technicians and engineers. We understand the nuances of the global market—from rigorous documentation requirements to the logistics of international shipping. Our export-oriented processes are designed to provide a seamless experience for our partners across the globe.",
    content: (
      <div
        className="flex h-[40vh] w-[50vw] ">
        <img src="/cr3.jpg" className="" />
      </div>
    ),
  },
  {
    title: "Our Commitment",
    description:
      "At MK Industries, we believe in reliability beyond the product. We are committed to fostering long-term partnerships built on transparency, technical integrity, and a relentless pursuit of engineering perfection. Whether you are looking for a high-volume manufacturing partner or a specialized development team, we have the infrastructure and the legacy to deliver.",
    content: (
      <div
        className="flex h-[40vh] w-[50vw] ">
        <img src="/cr4.jpg" className="" />
      </div>
    ),
  },
];
export function StickyScrollRevealDemo() {
  return (
    <div className="w-full py-4  overflow-hidden ">
      <StickyScroll content={content} />
    </div>
  );
}
