import Shell from "@/components/Shell";
import RevealInit from "@/components/RevealInit";
import { getContent } from "@/lib/content";

export default async function AboutPage() {
  const c = await getContent();
  const about = c.about;
  return (
    <Shell content={c}>
      <RevealInit />
      <section className="about" id="about" style={{paddingTop: 90}}>
        <div className="wrap">
          <div className="about-grid">
            <div className="about-left reveal show">
              <div className="kicker">{about.kicker}</div>
              <h2>{about.title} <span className="serif">{about.titleAccent}</span></h2>
              <p className="about-copy">{about.copy}</p>
              <div className="about-facts">
                {about.facts.map((f, i) => <div className="fact" key={i}><b>{f.value}</b><span>{f.label}</span></div>)}
              </div>
            </div>
            <div className="about-right reveal d1 show">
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
    </Shell>
  );
}
