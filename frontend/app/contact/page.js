import Shell from "@/components/Shell";
import RevealInit from "@/components/RevealInit";
import { getContent } from "@/lib/content";

export default async function ContactPage() {
  const c = await getContent();
  const contact = c.contact;
  return (
    <Shell content={c}>
      <RevealInit />
      <section className="contact" id="contact" style={{paddingTop: 90, paddingBottom: 0}}>
        <div className="wrap">
          <div className="contact-grid">
            <div className="reveal show">
              <div className="kicker">{contact.kicker}</div>
              <h2>{contact.title} <span className="serif">{contact.titleAccent}</span></h2>
              <p className="c-sub">{contact.sub}</p>
              <div className="contact-actions">
                <a href={contact.primaryHref} className="btn">{contact.primaryCta} <span className="arr">→</span></a>
                <a href={contact.secondaryHref} className="btn btn-outline">{contact.secondaryCta}</a>
              </div>
            </div>
            <div className="contact-card reveal d1 show">
              <div className="c-row"><span>Visit</span><div>{contact.visit.split("\n").map((l,i)=><span key={i}>{l}{i===0?<br/>:null}</span>)}</div></div>
              <div className="c-row"><span>Email</span><div><a href={`mailto:${contact.email}`}>{contact.email}</a></div></div>
              <div className="c-row"><span>Call</span><div><a href={`tel:${contact.phone1Tel}`}>{contact.phone1}</a><br /><a href={`tel:${contact.phone2Tel}`}>{contact.phone2}</a></div></div>
              <div className="c-row"><span>University</span><div><a href={contact.universityUrl} target="_blank" rel="noopener">{contact.universityLabel}</a></div></div>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
