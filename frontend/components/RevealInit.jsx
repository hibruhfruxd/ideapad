"use client";
import { useEffect } from "react";

export default function RevealInit() {
  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll(".reveal:not(.show)"));
    if (!("IntersectionObserver" in window)) { reveals.forEach((el) => el.classList.add("show")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    reveals.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
  return null;
}
