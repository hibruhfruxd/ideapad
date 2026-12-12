"use client";

import { useEffect } from "react";

export default function Site() {
  useEffect(() => {
    const header = document.querySelector("header");
    const onScroll = () => { if (header) header.classList.toggle("scrolled", window.scrollY > 12); };
    window.addEventListener("scroll", onScroll, { passive: true });

    const menuBtn = document.querySelector(".menu-btn");
    const mobileMenu = document.getElementById("mobileMenu");
    function closeMenu() {
      if (!menuBtn || !mobileMenu) return;
      menuBtn.classList.remove("open");
      mobileMenu.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
    function toggleMenu() {
      if (!menuBtn || !mobileMenu) return;
      const open = !mobileMenu.classList.contains("open");
      menuBtn.classList.toggle("open", open);
      mobileMenu.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }
    if (menuBtn) menuBtn.addEventListener("click", toggleMenu);
    const mobileLinks = mobileMenu ? Array.from(mobileMenu.querySelectorAll("a")) : [];
    mobileLinks.forEach((a) => a.addEventListener("click", closeMenu));

    const reveals = Array.from(document.querySelectorAll(".reveal"));
    let io;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } });
      }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("show"));
    }

    const sections = Array.from(document.querySelectorAll("section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".navlinks a"));
    const onScrollActive = () => {
      let current = "";
      sections.forEach((sec) => { if (window.scrollY >= sec.offsetTop - 170) current = sec.id; });
      navLinks.forEach((link) => { link.classList.toggle("active", link.getAttribute("href") === "#" + current); });
    };
    window.addEventListener("scroll", onScrollActive, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onScrollActive);
      if (menuBtn) menuBtn.removeEventListener("click", toggleMenu);
      mobileLinks.forEach((a) => a.removeEventListener("click", closeMenu));
      if (io) io.disconnect();
      closeMenu();
    };
  }, []);

  return (
    <>
﻿

<div className="utility">
  <div className="wrap">
    <span>ITM University Gwalior Â· Madhya Pradesh, India</span>
    <div className="u-right"><a href="mailto:centerhead@ideapad.com">centerhead@ideapad.com</a><a href="tel:+916263938524">+91 62639 38524</a></div>
  </div>
</div>

<header id="top">
  <div className="wrap">
    <nav className="nav">
      <a href="#top" className="brand" aria-label="IdeaPad home">
        <span className="mark"></span>
        <span><b>IDEAPAD</b><span>ITM University Gwalior</span></span>
      </a>
      <div className="navlinks">
        <a href="#about">About</a>
        <a href="#startups">Startups</a>
        <a href="#facilities">Facilities</a>
        <a href="#programs">Programs</a>
        <a href="#ecosystem">Ecosystem</a>
        <a href="#contact">Contact</a>
      </div>
      <a href="#contact" className="btn">Join IdeaPad <span className="arr">â†—</span></a>
      <button className="menu-btn" aria-label="Open menu" aria-expanded={false}><span></span><span></span><span></span></button>
    </nav>
  </div>
</header>

<div className="mobile-menu" id="mobileMenu">
  <a href="#about">About <span>â†—</span></a>
  <a href="#startups">Startups <span>â†—</span></a>
  <a href="#facilities">Facilities <span>â†—</span></a>
  <a href="#programs">Programs <span>â†—</span></a>
  <a href="#ecosystem">Ecosystem <span>â†—</span></a>
  <a href="#contact">Contact <span>â†—</span></a>
  <div className="m-contact">ITM Campus, NH-75 Sithouli,<br />Jhansi Road, Gwalior (M.P.) 474001<br /><br />centerhead@ideapad.com<br />+91 62639 38524</div>
</div>

<main>
<section className="hero" style={{ paddingBottom: '0' }}>
  <div className="hero-grid-bg"></div>
  <div className="wrap">
    <div className="hero-grid">
      <div className="reveal">
        <div className="eyebrow"><i></i> The business incubator at ITM University</div>
        <h1>Where student ideas become <span className="serif">real companies.</span></h1>
        <p className="hero-sub">IdeaPad helps students, faculty, and regional founders turn prototypes into ventures â€” with the labs, mentorship, and institutional support to build something that lasts.</p>
        <div className="hero-actions">
          <a href="#startups" className="btn">Explore startups <span className="arr">â†’</span></a>
          <a href="#about" className="btn btn-outline">About IdeaPad</a>
        </div>
        <div className="hero-note"><span className="line"></span> Rooted in Gwalior. <b>Open to every stream.</b></div>
      </div>
      <div className="hero-visual reveal d1">
        <div className="img-main">
          <div className="photo" style={{ backgroundImage: 'url(\'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80\')' }}></div>
          <div className="caption"><div><b>Inside the lab</b><span>Prototyping Â· Fabrication Â· Testing</span></div><span className="caption-num">01</span></div>
        </div>
        <div className="hero-side"><div className="photo" style={{ backgroundImage: 'url(\'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=500&q=80\')' }}></div></div>
        <div className="hero-badge"><span>Established</span><b>ITM Business &amp; Incubator Foundation</b><small>Gwalior, Madhya Pradesh Â· 2021</small></div>
        <div className="vertical-label">IdeaPad Â· ITM University</div>
      </div>
    </div>
    <div className="hero-strip">
      <div className="hero-stats">
        <div className="hstat"><b>350+</b><span>Incubatees mentored</span></div>
        <div className="hstat"><b>13</b><span>Ventures showcased</span></div>
        <div className="hstat"><b>3</b><span>Core incubation tracks</span></div>
        <div className="hstat"><b>Since 2021</b><span>Registered incubator</span></div>
      </div>
    </div>
  </div>
</section>

<div className="ticker" aria-label="IdeaPad startups">
  <div className="ticker-in">
    <div className="ticker-group">
      <span className="ticker-item">ServoFixAI</span><span className="ticker-item">LiftBuddy</span><span className="ticker-item">Kinetickics</span><span className="ticker-item">FreshLink</span><span className="ticker-item">Dravidaz</span><span className="ticker-item">PI Pvt. Ltd.</span><span className="ticker-item">Trinetra</span><span className="ticker-item">Punha</span><span className="ticker-item">OM</span><span className="ticker-item">Jatayu</span><span className="ticker-item">Neo Krimi</span><span className="ticker-item">Chanova</span><span className="ticker-item">Baaghi Customs</span>
    </div>
    <div className="ticker-group" aria-hidden="true">
      <span className="ticker-item">ServoFixAI</span><span className="ticker-item">LiftBuddy</span><span className="ticker-item">Kinetickics</span><span className="ticker-item">FreshLink</span><span className="ticker-item">Dravidaz</span><span className="ticker-item">PI Pvt. Ltd.</span><span className="ticker-item">Trinetra</span><span className="ticker-item">Punha</span><span className="ticker-item">OM</span><span className="ticker-item">Jatayu</span><span className="ticker-item">Neo Krimi</span><span className="ticker-item">Chanova</span><span className="ticker-item">Baaghi Customs</span>
    </div>
  </div>
</div>

<section className="about" id="about">
  <div className="wrap">
    <div className="about-grid">
      <div className="about-left reveal">
        <div className="kicker">The incubator</div>
        <h2>A launchpad built around the resources of a <span className="serif">university.</span></h2>
        <p className="about-copy">IdeaPad is the business incubator at ITM University Gwalior. It exists to help ideas from across disciplines become commercially viable enterprises â€” solving problems for the region and beyond.</p>
        <div className="about-facts">
          <div className="fact"><b>2021</b><span>Foundation established</span></div>
          <div className="fact"><b>350+</b><span>Incubatees mentored</span></div>
        </div>
      </div>
      <div className="about-right reveal d1">
        <p className="about-lead">The idea is simple: when students and faculty focus on the problems around them, those experiments can scale into <span className="serif">enterprises that create jobs.</span></p>
        <div className="about-body">
          <p><strong>An ecosystem, not a single room.</strong> IdeaPad draws on the resources of ITM Group â€” its schools, faculty, labs, and networks â€” so founders can access the right expertise at the right stage.</p>
          <p><strong>Support that follows the journey.</strong> From idea validation and prototyping to company registration, IP support, workspace, and investor connections, the incubator is designed around what early ventures actually need.</p>
        </div>
        <div className="about-sign"><span className="mark"></span> A registered business incubator at ITM University Gwalior</div>
      </div>
    </div>
  </div>
</section>

<section className="portfolio" id="startups">
  <div className="wrap">
    <div className="section-head reveal">
      <div><div className="kicker">The portfolio</div><h2>Ventures built in Gwalior. <span className="serif">Solving problems everywhere.</span></h2></div>
      <p>Student-led companies and early-stage ventures incubated at IdeaPad â€” across agritech, mobility, deep tech, and manufacturing.</p>
    </div>
    <div className="portfolio-grid">
      <article className="venture v-large reveal">
        <div className="v-photo" style={{ backgroundImage: 'url(\'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80\')' }}></div>
        <div className="v-content">
          <div className="v-top"><span className="v-tag">Agritech</span><span className="v-index">01</span><span className="v-arrow">â†—</span></div>
          <div className="v-bottom"><h3>FreshLink</h3><p>A technology platform connecting farmers and consumers directly â€” reducing middlemen, improving logistics, and working toward fairer prices and fresher produce.</p></div>
        </div>
      </article>
      <article className="venture v-medium v-dark reveal d1">
        <div className="v-photo" style={{ backgroundImage: 'url(\'https://images.unsplash.com/photo-1581093458791-9d42e3c7e117?auto=format&fit=crop&w=1000&q=80\')' }}></div>
        <div className="v-content">
          <div className="v-top"><span className="v-tag">Deep tech Â· Medtech</span><span className="v-arrow">â†—</span></div>
          <div className="v-bottom"><h3>Punha</h3><p>An India-made, AI-powered bionic arm using EMG signals and gesture recognition to restore independence for amputees.</p></div>
        </div>
      </article>
      <article className="venture v-medium reveal">
        <div className="v-photo" style={{ backgroundImage: 'url(\'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1000&q=80\')' }}></div>
        <div className="v-content">
          <div className="v-top"><span className="v-tag">Mobility</span><span className="v-index">03</span><span className="v-arrow">â†—</span></div>
          <div className="v-bottom"><h3>LiftBuddy</h3><p>A community-based ride-sharing platform making daily student commutes more affordable, convenient, and sustainable.</p></div>
        </div>
      </article>
      <article className="venture v-medium v-red reveal d1">
        <div className="v-content">
          <div className="v-top"><span className="v-tag">Mobility Â· Manufacturing</span><span className="v-arrow">â†—</span></div>
          <div className="v-bottom"><h3>Baaghi Customs</h3><p>Custom Royal Enfield builds rooted in the Chambal region's riding culture â€” turning local identity into a moto-heritage brand.</p></div>
        </div>
      </article>
      <div className="more-ventures reveal">
        <a href="#contact" className="other-v"><div><b>ServoFixAI</b><br /><span>Incubated at IdeaPad</span></div><i>â†—</i></a>
        <a href="#contact" className="other-v"><div><b>Kinetickics</b><br /><span>Incubated at IdeaPad</span></div><i>â†—</i></a>
        <a href="#contact" className="other-v"><div><b>Dravidaz</b><br /><span>Incubated at IdeaPad</span></div><i>â†—</i></a>
        <a href="#contact" className="other-v"><div><b>PI Pvt. Ltd.</b><br /><span>Incubated at IdeaPad</span></div><i>â†—</i></a>
        <a href="#contact" className="other-v"><div><b>Trinetra</b><br /><span>Incubated at IdeaPad</span></div><i>â†—</i></a>
        <a href="#contact" className="other-v"><div><b>Jatayu</b><br /><span>Incubated at IdeaPad</span></div><i>â†—</i></a>
        <a href="#contact" className="other-v"><div><b>Neo Krimi</b><br /><span>Incubated at IdeaPad</span></div><i>â†—</i></a>
        <a href="#contact" className="other-v"><div><b>Chanova</b><br /><span>Incubated at IdeaPad</span></div><i>â†—</i></a>
        <a href="#contact" className="other-v"><div><b>OM</b><br /><span>Incubated at IdeaPad</span></div><i>â†—</i></a>
      </div>
    </div>
  </div>
</section>

<section className="facilities" id="facilities">
  <div className="wrap">
    <div className="section-head reveal">
      <div><div className="kicker">Infrastructure</div><h2>Where prototypes become <span className="serif">products.</span></h2></div>
      <p>Purpose-built spaces for making, testing, and building â€” available to incubated teams and student innovators across the university.</p>
    </div>
    <div className="fac-editorial reveal">
      <div className="fac-main">
        <div className="photo" style={{ backgroundImage: 'url(\'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80\')' }}></div>
        <div className="fac-label"><div><span>Facility 01</span><b>Tinkerer's Lab</b></div><i>â†—</i></div>
      </div>
      <div className="fac-side">
        <div className="fac-img">
          <div className="photo" style={{ backgroundImage: 'url(\'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=900&q=80\')' }}></div>
          <div className="fac-label"><div><span>Facility 02</span><b>Fabrication &amp; CNC Lab</b></div><i>â†—</i></div>
        </div>
        <div className="fac-img">
          <div className="photo" style={{ backgroundImage: 'url(\'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80\')' }}></div>
          <div className="fac-label"><div><span>Facility 03</span><b>Co-working Space</b></div><i>â†—</i></div>
        </div>
      </div>
    </div>
    <div className="facility-list reveal d1">
      <div className="facility"><div className="f-num">01 / MAKE</div><h3>Tinkerer's Lab</h3><p>A hands-on space for electronics, prototyping, experimentation, and turning early concepts into working models.</p></div>
      <div className="facility"><div className="f-num">02 / BUILD</div><h3>Fabrication &amp; CNC Lab</h3><p>Digital fabrication and precision machining support for functional prototypes, custom parts, and small-batch builds.</p></div>
      <div className="facility"><div className="f-num">03 / WORK</div><h3>Co-working Space</h3><p>Flexible workstations and meeting rooms where founders, mentors, and teams can build side by side.</p></div>
    </div>
  </div>
</section>

<section className="programs" id="programs">
  <div className="wrap">
    <div className="section-head reveal">
      <div><div className="kicker">Incubation tracks</div><h2>Support for every <span className="serif">stage.</span></h2></div>
      <p>From an early idea to a registered company, IdeaPad's structure is designed to meet founders where they are.</p>
    </div>
    <div className="program-list reveal">
      <div className="program"><div className="program-n">01</div><h3>Idea Acceleration<span>8â€“10 weeks</span></h3><p>For early ideas that need shape. Work through problem validation, customer discovery, and a first prototype with structured guidance.</p><span className="p-arr">â†—</span></div>
      <div className="program"><div className="program-n">02</div><h3>Venture Incubation<span>12 weeks</span></h3><p>For teams ready to build. Move from prototype to market with mentorship, business model support, and access to IdeaPad's facilities.</p><span className="p-arr">â†—</span></div>
      <div className="program"><div className="program-n">03</div><h3>Business Incubation<span>Up to 3 years</span></h3><p>For ventures gaining traction. Longer-term space, mentorship, and connections to help a company stabilise, raise, and scale.</p><span className="p-arr">â†—</span></div>
    </div>
  </div>
</section>

<section className="ecosystem" id="ecosystem">
  <div className="wrap">
    <div className="eco-head reveal">
      <div><div className="kicker light">The ecosystem</div><h2>One university. <span className="serif">A connected support system.</span></h2></div>
      <p>IdeaPad sits inside a wider innovation structure at ITM â€” from policy and entrepreneurship development to student-led communities and national innovation programs.</p>
    </div>
    <div className="eco-grid reveal d1">
      <div className="eco-item"><span>01</span><div><b>NISP</b><small>National Innovation &amp; Startup Policy framework</small></div></div>
      <div className="eco-item"><span>02</span><div><b>EDC</b><small>Entrepreneurship Development Cell</small></div></div>
      <div className="eco-item"><span>03</span><div><b>IIC</b><small>Institution's Innovation Council</small></div></div>
      <div className="eco-item"><span>04</span><div><b>ITM SPARK</b><small>Student-led innovation community</small></div></div>
      <div className="eco-item"><span>05</span><div><b>IDEAPAD</b><small>Registered business incubator</small></div></div>
    </div>
  </div>
</section>

<section className="gallery-sec">
  <div className="wrap">
    <div className="section-head reveal">
      <div><div className="kicker">Inside IdeaPad</div><h2>The work, the people, <span className="serif">the energy.</span></h2></div>
      <p>A look inside the labs, workspaces, and rooms where student founders are building the next version of their ideas.</p>
    </div>
    <div className="gallery reveal">
      <div className="g-item"><div className="photo" style={{ backgroundImage: 'url(\'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80\')' }}></div><span className="g-label">Founders at work</span></div>
      <div className="g-item"><div className="photo" style={{ backgroundImage: 'url(\'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80\')' }}></div><span className="g-label">Prototyping</span></div>
      <div className="g-item"><div className="photo" style={{ backgroundImage: 'url(\'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80\')' }}></div><span className="g-label">Mentor sessions</span></div>
      <div className="g-item"><div className="photo" style={{ backgroundImage: 'url(\'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80\')' }}></div><span className="g-label">The workspace</span></div>
    </div>
  </div>
</section>

<section className="vision">
  <div className="wrap reveal">
    <div className="kicker light">Why IdeaPad exists</div>
    <blockquote>â€œIDEAPAD is envisioned that if various schools of the university and students concentrate on solving issues related to the region, their communities, the success of these experiments can be scaled commercially into an <span className="serif">enterprise.</span>â€</blockquote>
    <div className="quote-foot"><b>IdeaPad Â· ITM University Gwalior</b><span>Creating jobs, growing companies, and helping technologies evolve.</span></div>
  </div>
</section>

<section className="contact" id="contact">
  <div className="wrap">
    <div className="contact-grid">
      <div className="reveal">
        <div className="kicker">Start here</div>
        <h2>Have an idea worth <span className="serif">building?</span></h2>
        <p className="c-sub">Whether you're a student with an early concept, a faculty-led team, or a founder looking for an ecosystem, the first step is a conversation.</p>
        <div className="contact-actions">
          <a href="mailto:centerhead@ideapad.com?subject=IdeaPad%20incubation%20enquiry" className="btn">Write to IdeaPad <span className="arr">â†—</span></a>
          <a href="tel:+916263938524" className="btn btn-outline">Call the centre</a>
        </div>
      </div>
      <div className="contact-card reveal d1">
        <div className="c-row"><span>Visit</span><div>ITM Campus, NH-75 Sithouli,<br />Jhansi Road, Gwalior (M.P.) 474001, India</div></div>
        <div className="c-row"><span>Email</span><div><a href="mailto:centerhead@ideapad.com">centerhead@ideapad.com</a></div></div>
        <div className="c-row"><span>Call</span><div><a href="tel:+916263938524">+91 62639 38524</a><br /><a href="tel:+917000995458">+91 70009 95458</a></div></div>
        <div className="c-row"><span>University</span><div><a href="https://www.itmuniversity.ac.in/" target="_blank" rel="noopener">ITM University Gwalior â†—</a></div></div>
      </div>
    </div>
  </div>
</section>
</main>

<footer>
  <div className="wrap">
    <div className="foot-main">
      <div className="foot-brand">
        <a href="#top" className="brand"><span className="mark"></span><span><b>IDEAPAD</b><span>ITM University Gwalior</span></span></a>
        <p>The business incubator at ITM University Gwalior â€” helping student innovators turn ideas into enterprises.</p>
      </div>
      <div className="foot-col"><h5>Explore</h5><a href="#about">About</a><a href="#startups">Startups</a><a href="#facilities">Facilities</a><a href="#programs">Programs</a></div>
      <div className="foot-col"><h5>Ecosystem</h5><a href="#ecosystem">NISP</a><a href="#ecosystem">EDC</a><a href="#ecosystem">IIC</a><a href="#ecosystem">ITM SPARK</a></div>
      <div className="foot-col"><h5>Contact</h5><a href="mailto:centerhead@ideapad.com">centerhead@ideapad.com</a><a href="tel:+916263938524">+91 62639 38524</a><p>Gwalior, Madhya Pradesh</p></div>
    </div>
    <div className="foot-bot"><span>Â© 2026 IdeaPad, ITM University Gwalior. All rights reserved.</span><span>Built for the next generation of founders. <a href="#top">Back to top â†‘</a></span></div>
  </div>
</footer>



    </>
  );
}
