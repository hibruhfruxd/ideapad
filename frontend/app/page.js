import Link from "next/link";
import Shell from "@/components/Shell";
import RevealInit from "@/components/RevealInit";
import { getContent } from "@/lib/content";
import { assetUrl } from "@/lib/api";

export default async function Home() {
  const c = await getContent();
  const hero = c.hero;
  const about = c.about;
  const startups = c.startups;
  const facilities = c.facilities;
  const programs = c.programs;
  const gallery = c.gallery;
  return (
    <Shell content={c}>
      <RevealInit />
      <section className="hero" style={{ paddingBottom: 0 }}>
        <div className="hero-grid-bg"></div>
        <div className="wrap">
          <div className="hero-grid">
            <div className="reveal show">
              <div className="eyebrow"><i></i> {hero.eyebrow}</div>
              <h1>{hero.title} <span className="serif">{hero.titleAccent}</span></h1>
              <p className="hero-sub">{hero.subtitle}</p>
              <div className="hero-actions">
                <Link href={hero.primaryHref} className="btn">{hero.primaryCta} <span className="arr">→</span></Link>
                <Link href={hero.secondaryHref} className="btn btn-outline">{hero.secondaryCta}</Link>
              </div>
              <div className="hero-note"><span className="line"></span> {hero.noteLine} <b>{hero.noteBold}</b></div>
            </div>
            <div className="hero-visual reveal d1 show">
              <div className="img-main">
                <div className="photo" style={{ backgroundImage: `url('${assetUrl(hero.mainImage)}')` }}></div>
                <div className="caption"><div><b>{hero.mainCaption}</b><span>{hero.mainCaptionSub}</span></div><span className="caption-num">01</span></div>
              </div>
              <div className="hero-side"><div className="photo" style={{ backgroundImage: `url('${assetUrl(hero.sideImage)}')` }}></div></div>
              <div className="hero-badge"><span>{hero.badgeLabel}</span><b>{hero.badgeTitle}</b><small>{hero.badgeSub}</small></div>
              <div className="vertical-label">{hero.verticalLabel}</div>
            </div>
          </div>
          <div className="hero-strip">
            <div className="hero-stats">
              {hero.stats.map((s, i) => <div className="hstat" key={i}><b>{s.value}</b><span>{s.label}</span></div>)}
            </div>
          </div>
        </div>
      </section>

      <div className="ticker" aria-label="IdeaPad startups">
        <div className="ticker-in">
          <div className="ticker-group">{c.ticker.map((t, i) => <span className="ticker-item" key={`a${i}`}>{t}</span>)}</div>
          <div className="ticker-group" aria-hidden="true">{c.ticker.map((t, i) => <span className="ticker-item" key={`b${i}`}>{t}</span>)}</div>
        </div>
      </div>

      <section className="about" id="about">
        <div className="wrap">
          <div className="about-grid">
            <div className="about-left reveal">
              <div className="kicker">{about.kicker}</div>
              <h2>{about.title} <span className="serif">{about.titleAccent}</span></h2>
              <p className="about-copy">{about.copy}</p>
              <div className="about-facts">
                {about.facts.map((f, i) => <div className="fact" key={i}><b>{f.value}</b><span>{f.label}</span></div>)}
              </div>
            </div>
            <div className="about-right reveal d1">
              <p className="about-lead">{about.lead} <span className="serif">{about.leadAccent}</span></p>
              <div className="about-body">
                <p><strong>{about.body1Title}</strong> {about.body1}</p>
                <p><strong>{about.body2Title}</strong> {about.body2}</p>
              </div>
              <div className="about-sign"><img src="/logo.png" alt="" className="brand-mark-img" /> {about.sign}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="portfolio" id="startups">
        <div className="wrap">
          <div className="section-head reveal">
            <div><div className="kicker">{startups.kicker}</div><h2>{startups.title} <span className="serif">{startups.titleAccent}</span></h2></div>
            <p>{startups.lead}</p>
          </div>
          <div className="portfolio-grid">
            {startups.featured.map((s, i) => (
              <article className={`venture ${s.size === "large" ? "v-large" : "v-medium"} ${s.variant === "dark" ? "v-dark" : ""} ${s.variant === "red" ? "v-red" : ""} reveal ${i % 2 ? "d1" : ""}`} key={i}>
                {s.image ? <div className="v-photo" style={{ backgroundImage: `url('${assetUrl(s.image)}')` }}></div> : null}
                <div className="v-content">
                  <div className="v-top"><span className="v-tag">{s.tag}</span>{s.index ? <span className="v-index">{s.index}</span> : <span />}<span className="v-arrow">→</span></div>
                  <div className="v-bottom"><h3>{s.name}</h3><p>{s.description}</p></div>
                </div>
              </article>
            ))}
            <div className="more-ventures reveal">
              {startups.others.map((o, i) => (
                <Link href="/startups" className="other-v" key={i}><div><b>{o.name}</b><br /><span>{o.note}</span></div><i>→</i></Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="facilities" id="facilities">
        <div className="wrap">
          <div className="section-head reveal">
            <div><div className="kicker">{facilities.kicker}</div><h2>{facilities.title} <span className="serif">{facilities.titleAccent}</span></h2></div>
            <p>{facilities.lead}</p>
          </div>
          <div className="fac-editorial reveal">
            <div className="fac-main">
              <div className="photo" style={{ backgroundImage: `url('${assetUrl(facilities.images[0]?.image || "")}')` }}></div>
              <div className="fac-label"><div><span>{facilities.images[0]?.label}</span><b>{facilities.images[0]?.title}</b></div><i>→</i></div>
            </div>
            <div className="fac-side">
              {facilities.images.slice(1, 3).map((img, i) => (
                <div className="fac-img" key={i}>
                  <div className="photo" style={{ backgroundImage: `url('${assetUrl(img.image)}')` }}></div>
                  <div className="fac-label"><div><span>{img.label}</span><b>{img.title}</b></div><i>→</i></div>
                </div>
              ))}
            </div>
          </div>
          <div className="facility-list reveal d1">
            {facilities.items.map((f, i) => (
              <div className="facility" key={i}><div className="f-num">{f.num}</div><h3>{f.title}</h3><p>{f.description}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="programs" id="programs">
        <div className="wrap">
          <div className="section-head reveal">
            <div><div className="kicker">{programs.kicker}</div><h2>{programs.title} <span className="serif">{programs.titleAccent}</span></h2></div>
            <p>{programs.lead}</p>
          </div>
          <div className="program-list reveal">
            {programs.items.map((p, i) => (
              <div className="program" key={i}>
                <div className="program-n">{p.num}</div>
                <h3>{p.title}<span>{p.duration}</span></h3>
                <p>{p.description}</p>
                <span className="p-arr">→</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gallery-sec">
        <div className="wrap">
          <div className="section-head reveal">
            <div><div className="kicker">{gallery.kicker}</div><h2>{gallery.title} <span className="serif">{gallery.titleAccent}</span></h2></div>
            <p>{gallery.lead}</p>
          </div>
          <div className="gallery reveal">
            {gallery.items.map((g, i) => (
              <div className="g-item" key={i}><div className="photo" style={{ backgroundImage: `url('${assetUrl(g.image)}')` }}></div><span className="g-label">{g.label}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="vision">
        <div className="wrap reveal">
          <div className="kicker light">{c.vision.kicker}</div>
          <blockquote>{c.vision.quote} <span className="serif">{c.vision.quoteAccent}</span></blockquote>
          <div className="quote-foot"><b>{c.vision.name}</b><span>{c.vision.note}</span></div>
        </div>
      </section>

      <section className="contact" id="contact" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="contact-grid">
            <div className="reveal">
              <div className="kicker">{c.contact.kicker}</div>
              <h2>{c.contact.title} <span className="serif">{c.contact.titleAccent}</span></h2>
              <p className="c-sub">{c.contact.sub}</p>
              <div className="contact-actions">
                <a href={c.contact.primaryHref} className="btn">{c.contact.primaryCta} <span className="arr">→</span></a>
                <a href={c.contact.secondaryHref} className="btn btn-outline">{c.contact.secondaryCta}</a>
              </div>
            </div>
            <div className="contact-card reveal d1">
              <div className="c-row"><span>Visit</span><div>{c.contact.visit.split("\n").map((l,i)=><span key={i}>{l}{i===0?<br/>:null}</span>)}</div></div>
              <div className="c-row"><span>Email</span><div><a href={`mailto:${c.contact.email}`}>{c.contact.email}</a></div></div>
              <div className="c-row"><span>Call</span><div><a href={`tel:${c.contact.phone1Tel}`}>{c.contact.phone1}</a><br /><a href={`tel:${c.contact.phone2Tel}`}>{c.contact.phone2}</a></div></div>
              <div className="c-row"><span>University</span><div><a href={c.contact.universityUrl} target="_blank" rel="noopener">{c.contact.universityLabel}</a></div></div>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
