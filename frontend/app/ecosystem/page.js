import Shell from "@/components/Shell";
import RevealInit from "@/components/RevealInit";
import { getContent } from "@/lib/content";

export default async function EcosystemPage() {
  const c = await getContent();
  const eco = c.ecosystem;
  return (
    <Shell content={c}>
      <RevealInit />
      <section className="ecosystem" id="ecosystem" style={{paddingTop: 90}}>
        <div className="wrap">
          <div className="eco-head reveal show">
            <div><div className="kicker light">{eco.kicker}</div><h2>{eco.title} <span className="serif">{eco.titleAccent}</span></h2></div>
            <p>{eco.lead}</p>
          </div>
          <div className="eco-grid reveal d1 show">
            {eco.items.map((item, i) => (
              <div className="eco-item" key={i}><span>{item.num}</span><div><b>{item.name}</b><small>{item.description}</small></div></div>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
