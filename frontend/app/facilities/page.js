import Shell from "@/components/Shell";
import RevealInit from "@/components/RevealInit";
import { getContent } from "@/lib/content";
import { assetUrl } from "@/lib/api";

export default async function FacilitiesPage() {
  const c = await getContent();
  const facilities = c.facilities;
  return (
    <Shell content={c}>
      <RevealInit />
      <section className="facilities" id="facilities" style={{paddingTop: 90}}>
        <div className="wrap">
          <div className="section-head reveal show">
            <div><div className="kicker">{facilities.kicker}</div><h2>{facilities.title} <span className="serif">{facilities.titleAccent}</span></h2></div>
            <p>{facilities.lead}</p>
          </div>
          <div className="fac-editorial reveal show">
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
          <div className="facility-list reveal d1 show">
            {facilities.items.map((f, i) => (
              <div className="facility" key={i}><div className="f-num">{f.num}</div><h3>{f.title}</h3><p>{f.description}</p></div>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
