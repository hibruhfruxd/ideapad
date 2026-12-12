import Link from "next/link";
import Shell from "@/components/Shell";
import RevealInit from "@/components/RevealInit";
import { getContent } from "@/lib/content";
import { assetUrl } from "@/lib/api";

export default async function StartupsPage() {
  const c = await getContent();
  const startups = c.startups;
  return (
    <Shell content={c}>
      <RevealInit />
      <section className="portfolio" id="startups" style={{paddingTop: 90}}>
        <div className="wrap">
          <div className="section-head reveal show">
            <div><div className="kicker">{startups.kicker}</div><h2>{startups.title} <span className="serif">{startups.titleAccent}</span></h2></div>
            <p>{startups.lead}</p>
          </div>
          <div className="portfolio-grid">
            {startups.featured.map((s, i) => (
              <article className={`venture ${s.size === "large" ? "v-large" : "v-medium"} ${s.variant === "dark" ? "v-dark" : ""} ${s.variant === "red" ? "v-red" : ""} reveal show ${i % 2 ? "d1" : ""}`} key={i}>
                {s.image ? <div className="v-photo" style={{ backgroundImage: `url('${assetUrl(s.image)}')` }}></div> : null}
                <div className="v-content">
                  <div className="v-top"><span className="v-tag">{s.tag}</span>{s.index ? <span className="v-index">{s.index}</span> : <span />}<span className="v-arrow">→</span></div>
                  <div className="v-bottom"><h3>{s.name}</h3><p>{s.description}</p></div>
                </div>
              </article>
            ))}
            <div className="more-ventures reveal show">
              {startups.others.map((o, i) => (
                <Link href="/contact" className="other-v" key={i}><div><b>{o.name}</b><br /><span>{o.note}</span></div><i>→</i></Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
