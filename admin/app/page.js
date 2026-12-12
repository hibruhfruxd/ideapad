"use client";

import { useEffect, useState } from "react";
import { API, assetUrl, authHeaders } from "@/lib/api";

const TABS = ["Global", "Home", "About", "Startups", "Facilities", "Programs", "Ecosystem", "Gallery", "Vision", "Contact"];

function Text({ label, value, onChange, textarea }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <div className="field">
      <label>{label}</label>
      <Tag value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function ImageField({ label, value, onChange, password }) {
  const [uploading, setUploading] = useState(false);
  async function onFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch(`${API}/api/upload`, { method: "POST", headers: { ...authHeaders(password) }, body: fd });
    const data = await res.json().catch(() => ({}));
    setUploading(false);
    if (res.ok && data.url) onChange(data.url);
    else alert(data.error || "Upload failed");
  }
  const preview = assetUrl(value);
  return (
    <div className="field">
      <label>{label}</label>
      <div className="upload-row">
        <input value={value ?? ""} onChange={(e) => onChange(e.target.value)} placeholder="Image URL or upload" />
        <label className="btn btn-sm btn-outline" style={{ cursor: "pointer" }}>
          {uploading ? "Uploading..." : "Upload"}
          <input type="file" accept="image/*" onChange={onFile} style={{ display: "none" }} />
        </label>
        {value ? <button type="button" className="btn btn-sm btn-danger" onClick={() => onChange("")}>Remove</button> : null}
      </div>
      {preview ? <div className="img-preview wide"><img src={preview} alt="" /></div> : null}
    </div>
  );
}

export default function AdminPage() {
  const [tab, setTab] = useState("Global");
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [inputPass, setInputPass] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    const res = await fetch(`${API}/api/content`, { cache: "no-store" });
    if (!res.ok) throw new Error("load failed");
    setContent(await res.json());
  }

  useEffect(() => {
    load()
      .catch(() => setNotice(`Could not load content from backend (${API}). Make sure backend is running.`))
      .finally(() => setLoading(false));
    const saved = localStorage.getItem("ideapad_admin_pw");
    if (saved) { setPassword(saved); setAuthed(true); }
  }, []);

  async function login(e) {
    e.preventDefault();
    setError("");
    const res = await fetch(`${API}/api/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: inputPass }) });
    if (res.ok) {
      localStorage.setItem("ideapad_admin_pw", inputPass);
      setPassword(inputPass);
      setAuthed(true);
      setInputPass("");
    } else {
      const d = await res.json().catch(() => ({}));
      setError(d.error || "Login failed");
    }
  }

  function logout() {
    localStorage.removeItem("ideapad_admin_pw");
    setPassword("");
    setAuthed(false);
  }

  function set(path, value) {
    setContent((prev) => {
      const next = structuredClone(prev);
      let cur = next;
      for (let i = 0; i < path.length - 1; i++) cur = cur[path[i]];
      cur[path[path.length - 1]] = value;
      return next;
    });
  }

  async function save() {
    setSaving(true);
    setNotice("");
    const res = await fetch(`${API}/api/content`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeaders(password) },
      body: JSON.stringify(content),
    });
    const data = await res.json().catch(() => ({}));
    setSaving(false);
    if (res.ok) { setContent(data); setNotice("Saved. The live website will show the updated content."); }
    else { setNotice(data.error || "Save failed. Check password/backend."); if (res.status === 401) logout(); }
  }

  if (loading || !content) return <div className="admin-shell"><p className="muted">Loading...</p></div>;

  if (!authed) {
    return (
      <div className="login-box">
        <div className="admin-brand" style={{marginBottom:18}}><img src="/logo.png" alt="IdeaPad" /><div><b>IdeaPad Admin</b><span>Content management</span></div></div>
        <h1>Sign in</h1>
        <p>Manage every page, text, and image on the IdeaPad website. Default password: <code>admin123</code></p>
        {error ? <div className="notice err">{error}</div> : null}
        <form onSubmit={login}>
          <div className="field"><label>Password</label><input type="password" value={inputPass} onChange={(e) => setInputPass(e.target.value)} /></div>
          <button className="btn" type="submit">Sign in</button>
        </form>
        <p className="muted" style={{marginTop:14}}>Backend: {API}</p>
      </div>
    );
  }

  const c = content;
  return (
    <div className="admin-shell">
      <div className="admin-top">
        <div className="admin-brand"><img src="/logo.png" alt="IdeaPad" /><div><b>IdeaPad Admin</b><span>Edit every page, text, and poster</span></div></div>
        <div className="row-actions">
          <a className="btn btn-outline btn-sm" href={process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"} target="_blank" rel="noreferrer">View website</a>
          <button className="btn btn-outline btn-sm" onClick={logout}>Log out</button>
          <button className="btn btn-sm" onClick={save} disabled={saving}>{saving ? "Saving..." : "Save changes"}</button>
        </div>
      </div>

      {notice ? <div className={`notice ${notice.startsWith("Saved") ? "ok" : "err"}`}>{notice}</div> : null}

      <div className="admin-nav">
        {TABS.map((t) => <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>{t}</button>)}
      </div>

      {tab === "Global" && (
        <>
          <div className="panel">
            <h2>Utility Bar</h2>
            <p className="sub">Top bar shown on every page.</p>
            <div className="grid2">
              <Text label="Location" value={c.utility.location} onChange={(v)=>set(["utility","location"],v)} />
              <Text label="Email" value={c.utility.email} onChange={(v)=>set(["utility","email"],v)} />
              <Text label="Phone (display)" value={c.utility.phone} onChange={(v)=>set(["utility","phone"],v)} />
              <Text label="Phone (tel link)" value={c.utility.phoneTel} onChange={(v)=>set(["utility","phoneTel"],v)} />
            </div>
          </div>
          <div className="panel">
            <h2>Brand & Navigation</h2>
            <p className="sub">Logo is <code>frontend/public/logo.png</code> (image.png). You can replace that file to change logo/favicon.</p>
            <div className="grid2">
              <Text label="Brand name" value={c.brand.name} onChange={(v)=>set(["brand","name"],v)} />
              <Text label="Brand subtitle" value={c.brand.sub} onChange={(v)=>set(["brand","sub"],v)} />
              <Text label="Nav CTA text" value={c.nav.cta} onChange={(v)=>set(["nav","cta"],v)} />
              <Text label="Nav CTA link" value={c.nav.ctaHref} onChange={(v)=>set(["nav","ctaHref"],v)} />
            </div>
            <h3 style={{margin:'10px 0'}}>Nav links</h3>
            {c.nav.links.map((l,i)=>(
              <div className="grid2 item-card" key={i}>
                <Text label={`Link ${i+1} label`} value={l.label} onChange={(v)=>set(["nav","links",i,"label"],v)} />
                <Text label={`Link ${i+1} URL`} value={l.href} onChange={(v)=>set(["nav","links",i,"href"],v)} />
              </div>
            ))}
          </div>
          <div className="panel">
            <h2>Footer</h2>
            <div className="grid2">
              <Text label="Tagline" value={c.footer.tagline} onChange={(v)=>set(["footer","tagline"],v)} textarea />
              <Text label="Contact location" value={c.footer.contactLocation} onChange={(v)=>set(["footer","contactLocation"],v)} />
              <Text label="Bottom left" value={c.footer.bottomLeft} onChange={(v)=>set(["footer","bottomLeft"],v)} />
              <Text label="Bottom right" value={c.footer.bottomRight} onChange={(v)=>set(["footer","bottomRight"],v)} />
            </div>
          </div>
        </>
      )}

      {tab === "Home" && (
        <div className="panel">
          <h2>Home / Hero</h2>
          <p className="sub">Main hero section, posters, stats and CTA.</p>
          <div className="grid2">
            <Text label="Eyebrow" value={c.hero.eyebrow} onChange={(v)=>set(["hero","eyebrow"],v)} />
            <Text label="Vertical label" value={c.hero.verticalLabel} onChange={(v)=>set(["hero","verticalLabel"],v)} />
            <Text label="Title" value={c.hero.title} onChange={(v)=>set(["hero","title"],v)} />
            <Text label="Title accent (red italic)" value={c.hero.titleAccent} onChange={(v)=>set(["hero","titleAccent"],v)} />
          </div>
          <Text label="Subtitle" value={c.hero.subtitle} onChange={(v)=>set(["hero","subtitle"],v)} textarea />
          <div className="grid2">
            <Text label="Primary CTA" value={c.hero.primaryCta} onChange={(v)=>set(["hero","primaryCta"],v)} />
            <Text label="Primary CTA link" value={c.hero.primaryHref} onChange={(v)=>set(["hero","primaryHref"],v)} />
            <Text label="Secondary CTA" value={c.hero.secondaryCta} onChange={(v)=>set(["hero","secondaryCta"],v)} />
            <Text label="Secondary CTA link" value={c.hero.secondaryHref} onChange={(v)=>set(["hero","secondaryHref"],v)} />
            <Text label="Note line" value={c.hero.noteLine} onChange={(v)=>set(["hero","noteLine"],v)} />
            <Text label="Note bold" value={c.hero.noteBold} onChange={(v)=>set(["hero","noteBold"],v)} />
          </div>
          <div className="grid2">
            <ImageField label="Main hero image/poster" value={c.hero.mainImage} onChange={(v)=>set(["hero","mainImage"],v)} password={password} />
            <ImageField label="Side image" value={c.hero.sideImage} onChange={(v)=>set(["hero","sideImage"],v)} password={password} />
          </div>
          <div className="grid2">
            <Text label="Main caption" value={c.hero.mainCaption} onChange={(v)=>set(["hero","mainCaption"],v)} />
            <Text label="Main caption sub" value={c.hero.mainCaptionSub} onChange={(v)=>set(["hero","mainCaptionSub"],v)} />
            <Text label="Badge label" value={c.hero.badgeLabel} onChange={(v)=>set(["hero","badgeLabel"],v)} />
            <Text label="Badge title" value={c.hero.badgeTitle} onChange={(v)=>set(["hero","badgeTitle"],v)} />
            <Text label="Badge sub" value={c.hero.badgeSub} onChange={(v)=>set(["hero","badgeSub"],v)} />
          </div>
          <h3 style={{margin:'10px 0'}}>Hero stats</h3>
          <div className="grid2">
            {c.hero.stats.map((s,i)=>(
              <div className="item-card" key={i}>
                <Text label="Value" value={s.value} onChange={(v)=>set(["hero","stats",i,"value"],v)} />
                <Text label="Label" value={s.label} onChange={(v)=>set(["hero","stats",i,"label"],v)} />
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "About" && (
        <div className="panel">
          <h2>About Page</h2>
          <div className="grid2">
            <Text label="Kicker" value={c.about.kicker} onChange={(v)=>set(["about","kicker"],v)} />
            <Text label="Sign line" value={c.about.sign} onChange={(v)=>set(["about","sign"],v)} />
            <Text label="Title" value={c.about.title} onChange={(v)=>set(["about","title"],v)} />
            <Text label="Title accent" value={c.about.titleAccent} onChange={(v)=>set(["about","titleAccent"],v)} />
          </div>
          <Text label="Copy" value={c.about.copy} onChange={(v)=>set(["about","copy"],v)} textarea />
          <Text label="Lead" value={c.about.lead} onChange={(v)=>set(["about","lead"],v)} textarea />
          <Text label="Lead accent" value={c.about.leadAccent} onChange={(v)=>set(["about","leadAccent"],v)} />
          <div className="grid2">
            <Text label="Body 1 title" value={c.about.body1Title} onChange={(v)=>set(["about","body1Title"],v)} />
            <Text label="Body 2 title" value={c.about.body2Title} onChange={(v)=>set(["about","body2Title"],v)} />
          </div>
          <Text label="Body 1" value={c.about.body1} onChange={(v)=>set(["about","body1"],v)} textarea />
          <Text label="Body 2" value={c.about.body2} onChange={(v)=>set(["about","body2"],v)} textarea />
          <h3 style={{margin:'10px 0'}}>Facts</h3>
          <div className="grid2">
            {c.about.facts.map((f,i)=>(
              <div className="item-card" key={i}>
                <Text label="Value" value={f.value} onChange={(v)=>set(["about","facts",i,"value"],v)} />
                <Text label="Label" value={f.label} onChange={(v)=>set(["about","facts",i,"label"],v)} />
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "Startups" && (
        <div className="panel">
          <h2>Startups Page</h2>
          <div className="grid2">
            <Text label="Kicker" value={c.startups.kicker} onChange={(v)=>set(["startups","kicker"],v)} />
            <Text label="Lead" value={c.startups.lead} onChange={(v)=>set(["startups","lead"],v)} />
            <Text label="Title" value={c.startups.title} onChange={(v)=>set(["startups","title"],v)} />
            <Text label="Title accent" value={c.startups.titleAccent} onChange={(v)=>set(["startups","titleAccent"],v)} />
          </div>
          <hr className="sep" />
          <h3 style={{margin:'0 0 10px'}}>Ticker (startup names on home)</h3>
          <Text label="Ticker items (comma separated)" value={c.ticker.join(", ")} onChange={(v)=>set(["ticker"], v.split(",").map(s=>s.trim()).filter(Boolean))} />
          <hr className="sep" />
          <h3 style={{margin:'0 0 10px'}}>Featured startup cards (with posters)</h3>
          {c.startups.featured.map((s,i)=>(
            <div className="item-card" key={i}>
              <div className="item-head"><b>Featured startup {i+1}</b><button className="btn btn-sm btn-danger" onClick={()=>{const n=structuredClone(c); n.startups.featured.splice(i,1); setContent(n);}}>Remove</button></div>
              <div className="grid2">
                <Text label="Name" value={s.name} onChange={(v)=>set(["startups","featured",i,"name"],v)} />
                <Text label="Tag / sector" value={s.tag} onChange={(v)=>set(["startups","featured",i,"tag"],v)} />
                <Text label="Index (e.g. 01)" value={s.index} onChange={(v)=>set(["startups","featured",i,"index"],v)} />
                <div className="field"><label>Card style</label><select value={s.variant||""} onChange={(e)=>set(["startups","featured",i,"variant"],e.target.value)}><option value="">Light</option><option value="dark">Dark</option><option value="red">Red</option></select></div>
                <div className="field"><label>Size</label><select value={s.size||"medium"} onChange={(e)=>set(["startups","featured",i,"size"],e.target.value)}><option value="large">Large</option><option value="medium">Medium</option></select></div>
              </div>
              <Text label="Description" value={s.description} onChange={(v)=>set(["startups","featured",i,"description"],v)} textarea />
              <ImageField label="Startup poster/image" value={s.image} onChange={(v)=>set(["startups","featured",i,"image"],v)} password={password} />
            </div>
          ))}
          <button className="btn btn-outline btn-sm" onClick={()=>{const n=structuredClone(c); n.startups.featured.push({name:"New Startup",tag:"Sector",index:"",description:"Description",image:"",size:"medium",variant:""}); setContent(n);}}>+ Add featured startup</button>
          <hr className="sep" />
          <h3 style={{margin:'0 0 10px'}}>Other startups list</h3>
          {c.startups.others.map((o,i)=>(
            <div className="item-card" key={i}>
              <div className="item-head"><b>Startup {i+1}</b><button className="btn btn-sm btn-danger" onClick={()=>{const n=structuredClone(c); n.startups.others.splice(i,1); setContent(n);}}>Remove</button></div>
              <div className="grid2">
                <Text label="Name" value={o.name} onChange={(v)=>set(["startups","others",i,"name"],v)} />
                <Text label="Note" value={o.note} onChange={(v)=>set(["startups","others",i,"note"],v)} />
              </div>
            </div>
          ))}
          <button className="btn btn-outline btn-sm" onClick={()=>{const n=structuredClone(c); n.startups.others.push({name:"New Startup",note:"Incubated at IdeaPad"}); setContent(n);}}>+ Add startup</button>
        </div>
      )}
      {tab === "Facilities" && (
        <div className="panel">
          <h2>Facilities Page</h2>
          <div className="grid2">
            <Text label="Kicker" value={c.facilities.kicker} onChange={(v)=>set(["facilities","kicker"],v)} />
            <Text label="Lead" value={c.facilities.lead} onChange={(v)=>set(["facilities","lead"],v)} />
            <Text label="Title" value={c.facilities.title} onChange={(v)=>set(["facilities","title"],v)} />
            <Text label="Title accent" value={c.facilities.titleAccent} onChange={(v)=>set(["facilities","titleAccent"],v)} />
          </div>
          <h3 style={{margin:'10px 0'}}>Facility posters/images</h3>
          {c.facilities.images.map((img,i)=>(
            <div className="item-card" key={i}>
              <div className="item-head"><b>Image {i+1}</b></div>
              <div className="grid2">
                <Text label="Label" value={img.label} onChange={(v)=>set(["facilities","images",i,"label"],v)} />
                <Text label="Title" value={img.title} onChange={(v)=>set(["facilities","images",i,"title"],v)} />
              </div>
              <ImageField label="Image" value={img.image} onChange={(v)=>set(["facilities","images",i,"image"],v)} password={password} />
            </div>
          ))}
          <h3 style={{margin:'10px 0'}}>Facility details</h3>
          {c.facilities.items.map((f,i)=>(
            <div className="item-card" key={i}>
              <div className="item-head"><b>Facility {i+1}</b><button className="btn btn-sm btn-danger" onClick={()=>{const n=structuredClone(c); n.facilities.items.splice(i,1); setContent(n);}}>Remove</button></div>
              <div className="grid2">
                <Text label="Number" value={f.num} onChange={(v)=>set(["facilities","items",i,"num"],v)} />
                <Text label="Title" value={f.title} onChange={(v)=>set(["facilities","items",i,"title"],v)} />
              </div>
              <Text label="Description" value={f.description} onChange={(v)=>set(["facilities","items",i,"description"],v)} textarea />
            </div>
          ))}
          <button className="btn btn-outline btn-sm" onClick={()=>{const n=structuredClone(c); n.facilities.items.push({num:"04 / NEW",title:"New facility",description:"Description"}); setContent(n);}}>+ Add facility</button>
        </div>
      )}

      {tab === "Programs" && (
        <div className="panel">
          <h2>Programs Page</h2>
          <div className="grid2">
            <Text label="Kicker" value={c.programs.kicker} onChange={(v)=>set(["programs","kicker"],v)} />
            <Text label="Lead" value={c.programs.lead} onChange={(v)=>set(["programs","lead"],v)} />
            <Text label="Title" value={c.programs.title} onChange={(v)=>set(["programs","title"],v)} />
            <Text label="Title accent" value={c.programs.titleAccent} onChange={(v)=>set(["programs","titleAccent"],v)} />
          </div>
          <h3 style={{margin:'10px 0'}}>Program tracks</h3>
          {c.programs.items.map((p,i)=>(
            <div className="item-card" key={i}>
              <div className="item-head"><b>Program {i+1}</b><button className="btn btn-sm btn-danger" onClick={()=>{const n=structuredClone(c); n.programs.items.splice(i,1); setContent(n);}}>Remove</button></div>
              <div className="grid3">
                <Text label="Number" value={p.num} onChange={(v)=>set(["programs","items",i,"num"],v)} />
                <Text label="Title" value={p.title} onChange={(v)=>set(["programs","items",i,"title"],v)} />
                <Text label="Duration" value={p.duration} onChange={(v)=>set(["programs","items",i,"duration"],v)} />
              </div>
              <Text label="Description" value={p.description} onChange={(v)=>set(["programs","items",i,"description"],v)} textarea />
            </div>
          ))}
          <button className="btn btn-outline btn-sm" onClick={()=>{const n=structuredClone(c); n.programs.items.push({num:"04",title:"New Program",duration:"Duration",description:"Description"}); setContent(n);}}>+ Add program</button>
        </div>
      )}

      {tab === "Ecosystem" && (
        <div className="panel">
          <h2>Ecosystem Page</h2>
          <div className="grid2">
            <Text label="Kicker" value={c.ecosystem.kicker} onChange={(v)=>set(["ecosystem","kicker"],v)} />
            <Text label="Lead" value={c.ecosystem.lead} onChange={(v)=>set(["ecosystem","lead"],v)} />
            <Text label="Title" value={c.ecosystem.title} onChange={(v)=>set(["ecosystem","title"],v)} />
            <Text label="Title accent" value={c.ecosystem.titleAccent} onChange={(v)=>set(["ecosystem","titleAccent"],v)} />
          </div>
          <h3 style={{margin:'10px 0'}}>Ecosystem items</h3>
          {c.ecosystem.items.map((it,i)=>(
            <div className="item-card" key={i}>
              <div className="item-head"><b>Item {i+1}</b><button className="btn btn-sm btn-danger" onClick={()=>{const n=structuredClone(c); n.ecosystem.items.splice(i,1); setContent(n);}}>Remove</button></div>
              <div className="grid3">
                <Text label="Number" value={it.num} onChange={(v)=>set(["ecosystem","items",i,"num"],v)} />
                <Text label="Name" value={it.name} onChange={(v)=>set(["ecosystem","items",i,"name"],v)} />
                <Text label="Description" value={it.description} onChange={(v)=>set(["ecosystem","items",i,"description"],v)} />
              </div>
            </div>
          ))}
          <button className="btn btn-outline btn-sm" onClick={()=>{const n=structuredClone(c); n.ecosystem.items.push({num:"06",name:"New",description:"Description"}); setContent(n);}}>+ Add item</button>
        </div>
      )}

      {tab === "Gallery" && (
        <div className="panel">
          <h2>Gallery / Inside IdeaPad</h2>
          <div className="grid2">
            <Text label="Kicker" value={c.gallery.kicker} onChange={(v)=>set(["gallery","kicker"],v)} />
            <Text label="Lead" value={c.gallery.lead} onChange={(v)=>set(["gallery","lead"],v)} />
            <Text label="Title" value={c.gallery.title} onChange={(v)=>set(["gallery","title"],v)} />
            <Text label="Title accent" value={c.gallery.titleAccent} onChange={(v)=>set(["gallery","titleAccent"],v)} />
          </div>
          <h3 style={{margin:'10px 0'}}>Gallery posters</h3>
          {c.gallery.items.map((g,i)=>(
            <div className="item-card" key={i}>
              <div className="item-head"><b>Image {i+1}</b><button className="btn btn-sm btn-danger" onClick={()=>{const n=structuredClone(c); n.gallery.items.splice(i,1); setContent(n);}}>Remove</button></div>
              <Text label="Label" value={g.label} onChange={(v)=>set(["gallery","items",i,"label"],v)} />
              <ImageField label="Image / poster" value={g.image} onChange={(v)=>set(["gallery","items",i,"image"],v)} password={password} />
            </div>
          ))}
          <button className="btn btn-outline btn-sm" onClick={()=>{const n=structuredClone(c); n.gallery.items.push({label:"New image",image:""}); setContent(n);}}>+ Add image</button>
        </div>
      )}

      {tab === "Vision" && (
        <div className="panel">
          <h2>Vision / Quote Section</h2>
          <div className="grid2">
            <Text label="Kicker" value={c.vision.kicker} onChange={(v)=>set(["vision","kicker"],v)} />
            <Text label="Name" value={c.vision.name} onChange={(v)=>set(["vision","name"],v)} />
          </div>
          <Text label="Quote" value={c.vision.quote} onChange={(v)=>set(["vision","quote"],v)} textarea />
          <Text label="Quote accent (italic end)" value={c.vision.quoteAccent} onChange={(v)=>set(["vision","quoteAccent"],v)} />
          <Text label="Note" value={c.vision.note} onChange={(v)=>set(["vision","note"],v)} />
        </div>
      )}

      {tab === "Contact" && (
        <div className="panel">
          <h2>Contact Page</h2>
          <div className="grid2">
            <Text label="Kicker" value={c.contact.kicker} onChange={(v)=>set(["contact","kicker"],v)} />
            <Text label="Title" value={c.contact.title} onChange={(v)=>set(["contact","title"],v)} />
            <Text label="Title accent" value={c.contact.titleAccent} onChange={(v)=>set(["contact","titleAccent"],v)} />
            <Text label="Primary CTA" value={c.contact.primaryCta} onChange={(v)=>set(["contact","primaryCta"],v)} />
            <Text label="Primary CTA link" value={c.contact.primaryHref} onChange={(v)=>set(["contact","primaryHref"],v)} />
            <Text label="Secondary CTA" value={c.contact.secondaryCta} onChange={(v)=>set(["contact","secondaryCta"],v)} />
            <Text label="Secondary CTA link" value={c.contact.secondaryHref} onChange={(v)=>set(["contact","secondaryHref"],v)} />
          </div>
          <Text label="Subtitle" value={c.contact.sub} onChange={(v)=>set(["contact","sub"],v)} textarea />
          <Text label="Visit address (use new line)" value={c.contact.visit} onChange={(v)=>set(["contact","visit"],v)} textarea />
          <div className="grid2">
            <Text label="Email" value={c.contact.email} onChange={(v)=>set(["contact","email"],v)} />
            <Text label="University label" value={c.contact.universityLabel} onChange={(v)=>set(["contact","universityLabel"],v)} />
            <Text label="Phone 1" value={c.contact.phone1} onChange={(v)=>set(["contact","phone1"],v)} />
            <Text label="Phone 1 tel" value={c.contact.phone1Tel} onChange={(v)=>set(["contact","phone1Tel"],v)} />
            <Text label="Phone 2" value={c.contact.phone2} onChange={(v)=>set(["contact","phone2"],v)} />
            <Text label="Phone 2 tel" value={c.contact.phone2Tel} onChange={(v)=>set(["contact","phone2Tel"],v)} />
            <Text label="University URL" value={c.contact.universityUrl} onChange={(v)=>set(["contact","universityUrl"],v)} />
          </div>
        </div>
      )}

      <div style={{display:'flex',justifyContent:'flex-end',marginTop:16}}>
        <button className="btn" onClick={save} disabled={saving}>{saving ? "Saving..." : "Save changes"}</button>
      </div>
    </div>
  );
}
