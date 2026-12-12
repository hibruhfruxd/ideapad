import Shell from "@/components/Shell";
import RevealInit from "@/components/RevealInit";
import { getContent } from "@/lib/content";

export default async function ProgramsPage() {
  const c = await getContent();
  const programs = c.programs;
  return (
    <Shell content={c}>
      <RevealInit />
      <section className="programs" id="programs" style={{paddingTop: 90}}>
        <div className="wrap">
          <div className="section-head reveal show">
            <div><div className="kicker">{programs.kicker}</div><h2>{programs.title} <span className="serif">{programs.titleAccent}</span></h2></div>
            <p>{programs.lead}</p>
          </div>
          <div className="program-list reveal show">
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
    </Shell>
  );
}
