import { Fragment, type CSSProperties } from "react";
import { about, contacts, contactUi, core, coreTitle, email, facts, nav, proof, resume, skillsUi, stages, system, timelineUi, topics, ui, type Lang, type Logo, type Stop, type Text } from "./content";
import { groupIds, projects, projectsUi, type GroupId, type Kind, type Step } from "./projects";
import { Icon } from "./Icon";
import { Brand } from "./Brand";

const base = import.meta.env.BASE_URL;

const groups = Object.keys(groupIds) as GroupId[];
const allGroups = system.flatMap((s) => s.groups);
const groupName = (g: GroupId) => allGroups.find((x) => x.name.en === groupIds[g])!.name;
const toolName = (en: string): Text => allGroups.flatMap((g) => g.tools).find((x): x is Text => typeof x !== "string" && x.en === en) ?? { en, ar: en };

/* Picking a project or a skill works without any script: these rules connect each button to what it shows. */
const picks = projects.map((p) => `#projects:has(#pick-${p.id}:checked) #see-${p.id}{visibility:visible;--node:fire;--wire:draw}`).join("")
  + groups.map((g) => `#projects:has(#use-${g}:checked){.row:not(.u-${g}){--row:#9dabcd;--faint:.35}.pane:not(.u-${g}){--deck:none}.g-${g}{--on:1}}`).join("");
/* Contact: everything except WhatsApp, which the chat uses. Each link lights up its own wire. */
const ways = [...contacts.slice(2, 4), { label: { en: "Email", ar: "البريد" }, value: email, href: "mailto:" + email }, contacts[1], ...contacts.slice(4)];
const talk = topics.map((x) => `#contact:has(#ask-${x.id}:checked) #say-${x.id}{visibility:visible;--dots:dots;--pop:pop}`).join("")
  + ways.map((_, i) => `.reach:has(#way-${i}:is(:hover,:focus-visible)) .way-${i}{--lit:1}`).join("");
/** Every download button is this same link. */
const pdf = { href: base + resume.file, download: resume.save, type: "application/pdf", hrefLang: "en" };
const uses = (tools: object) => Object.keys(tools).map((g) => " u-" + g).join("");

export function App({ lang }: { lang: Lang }) {
  const say = (x: Text) => x[lang];
  return (
    <>
      <a className="skip" href="#main">{say(ui.skip)}</a>
      <header className="top">
        <a className="me" href="#main"><Brand /><span className="word">{say(ui.name)}</span></a>
        <nav aria-label={say(ui.menu)}>{nav.map((n) => <a key={n.id} href={"#" + n.id} className={n.id === "about" ? "extra" : undefined}>{say(n.name)}</a>)}</nav>
        <div className="side">
          <a className="cv" {...pdf} aria-label={say(ui.getResume)}><Icon name="Download" /><span>{say(ui.resume)}</span></a>
          <a className="lang" href={lang === "en" ? base + "ar/" : base} lang={lang === "en" ? "ar" : "en"}>{say(ui.other)}</a>
        </div>
      </header>
      <main id="main">
        <section className="hero">
          <div className="stage">
            <h1>{say(ui.name).split(" ").map((w, i) => <span key={w}>{i > 0 && " "}{w}</span>)}</h1>
            <p className="role">{say(ui.role)}</p>
            <p className="open">{say(ui.open)}</p>
            <img className="desk" src={base + "abbas-desk.webp"} srcSet={`${base}abbas-desk-640.webp 640w, ${base}abbas-desk.webp 1086w`} sizes="(max-width: 620px) 100vw, 640px" width="1086" height="992" alt={say(ui.photoAlt)} fetchPriority="high" />
            <ul className="proof">{proof.map((p) => <li key={p.value}><b dir="ltr">{p.value}</b>{say(p.label)}</li>)}</ul>
          </div>
          <div className="pitch">
            <p className="claim">{say(ui.claim)}</p>
            <div>
              <p>{say(ui.lead)}</p>
              <p className="go">
                <a className="btn" href={"mailto:" + email} aria-label={say(ui.email)}><Icon name="Email" /></a>
                <a className="btn plain" href={contacts[0].href} aria-label={say(contacts[0].label)}><Icon name="WhatsApp" /></a>
                <a className="btn plain" href={contacts[2].href} aria-label={say(contacts[2].label)}><Icon name="LinkedIn" /></a>
                <a className="btn cv" {...pdf} aria-label={say(ui.getResume)}><Icon name="Download" /><span>{say(ui.resume)}</span></a>
              </p>
            </div>
          </div>
        </section>
        <section className="core">
          <h2 className="sr">{say(coreTitle)}</h2>
          <ul>{core.map((c) => <li key={c.name.en}><h3>{say(c.name)}</h3><p>{say(c.text)}</p></li>)}</ul>
        </section>
        <dl className="facts">
          {facts.map((f) => <div key={f.label.en}><dt>{say(f.label)}</dt>{f.items.map((x) => <dd key={x.main.en}><b>{say(x.main)}</b>{x.note && <span>{say(x.note)}</span>}</dd>)}</div>)}
        </dl>

        <section id="skills">
          <h2>{say(skillsUi.title)}</h2>
          <p className="sub">{say(skillsUi.lead)}</p>
          <div className="map">
            {system.map((s) => (
              <div key={s.part} className={"map-" + s.part}>
                <p className="step">{say(s.title)}</p>
                <div className="groups">
                  {s.groups.map((g) => (
                    <div key={g.name.en} className="group">
                      <h3>{say(g.name)}</h3>
                      <Logos tools={g.tools} />
                      {(s.part === "in" || s.part === "out") && <><Wire /><Wire lit /></>}
                      <ul>{g.tools.map((x) => (typeof x === "string" ? <li key={x} dir="ltr">{x}</li> : <li key={x.en}>{say(x)}</li>))}</ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="note">{say(skillsUi.note)}</p>
        </section>

        <section id="experience">
          <h2>{say(timelineUi.title)}</h2>
          <p className="sub">{say(timelineUi.lead)}</p>
          <div className="braid">
            <p className="tip"><b>{say(timelineUi.now)}</b></p>
            <div className="fork">
              <Wires from={50} to={side(0)} />
              <p className="study">{say(timelineUi.study)}</p>
              <p className="work">{say(timelineUi.work)}</p>
            </div>
            {stages.map((x, i) => (
              <Fragment key={x.work.title.en}>
                {i > 0 && <Wires from={side(i - 1)} to={side(i)} />}
                <div className="leg">
                  <Wires from={side(i)} to={side(i)} />
                  <Card kind={i % 2 ? "work left" : "work right"} stop={x.work} say={say} />
                  <Card kind={i % 2 ? "study right" : "study left"} stop={x.study} say={say} />
                </div>
              </Fragment>
            ))}
            <Wires from={side(stages.length - 1)} to={50} />
            <p className="tip start"><b>{timelineUi.start.year}</b><span>{say(timelineUi.start.text)}</span></p>
          </div>
          <p className="onepage"><span>{say(timelineUi.page)}</span><a className="send" {...pdf}><Icon name="Download" />{say(ui.getResume)}</a></p>
        </section>

        <section id="projects">
          <h2>{say(projectsUi.title)}</h2>
          <p className="sub">{say(projectsUi.lead)}</p>
          <style>{picks}</style>
          <div className="lab">
            <div className="index">
              <label className="skill">
                {say(projectsUi.filter)}
                <select defaultValue="">
                  <option value="">{say(projectsUi.all)} ({projects.length})</option>
                  {groups.map((g) => <option key={g} value={g} id={"use-" + g}>{say(groupName(g))} ({projects.filter((p) => p.tools[g]).length})</option>)}
                </select>
              </label>
              <fieldset className="rows">
                <legend className="unseen">{say(projectsUi.pick)}</legend>
                {projects.map((p, i) => (
                  <label key={p.id} className={"row" + uses(p.tools)}>
                    <input type="radio" name="project" id={"pick-" + p.id} aria-controls={"see-" + p.id} defaultChecked={i === 0} />
                    <Glyph flow={p.flow} />
                    <span>{say(p.name)}</span>
                  </label>
                ))}
              </fieldset>
            </div>
            <div className="panes" style={{ "--prev": JSON.stringify(say(projectsUi.prev)), "--next": JSON.stringify(say(projectsUi.next)) } as CSSProperties}>
              {projects.map((p, i) => (
                <article key={p.id} id={"see-" + p.id} className={"pane" + uses(p.tools)}>
                  <header>
                    <p className="area">{say(p.area)}<span>{say(projectsUi.count(i + 1, projects.length))}</span></p>
                    <h3>{say(p.name)}</h3>
                    <p>{say(p.text)}</p>
                  </header>
                  <Flow flow={p.flow} say={say} />
                  <p className="legend">{(["ai", "check", "person"] as const).filter((k) => p.flow.flat().some((n) => n.kind === k)).map((k) => <span key={k} className={k}>{say(projectsUi.legend[k])}</span>)}<span className="from">{say(p.from)}</span></p>
                  <dl className="tools">{groups.filter((g) => p.tools[g]).map((g) => <div key={g} className={"g-" + g}><dt>{say(groupName(g))}</dt><dd>{p.tools[g]!.map((x, i) => <span key={x}>{i > 0 && (lang === "ar" ? "، " : ", ")}<bdi>{say(toolName(x))}</bdi></span>)}</dd></div>)}</dl>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <h2>{say(about.title)}</h2>
          <div className="story">
            <p>{say(about.story).split(" ").map((w, i, all) => <Fragment key={i}><span style={{ "--n": (i / all.length).toFixed(3) } as CSSProperties}>{w}</span> </Fragment>)}</p>
            <img src={base + about.photo.src} width={about.photo.w} height={about.photo.h} alt={say(about.photo.text)} loading="lazy" />
          </div>
          <div className="model">
            <header>
              <h3>{say(about.card.title)}</h3>
              <p>{say(about.card.lead)}</p>
            </header>
            <dl>{about.card.rows.map((r) => <div key={r.name.en}><dt>{say(r.name)}</dt><dd>{say(r.text)}</dd></div>)}</dl>
            <img src={base + about.card.photo.src} width={about.card.photo.w} height={about.card.photo.h} alt="" loading="lazy" />
          </div>
          <fieldset className="shots">
            <legend className="unseen">{say(about.shots)}</legend>
            {about.photos.map((p, i) => (
              <label key={p.src}>
                <input type="radio" name="shot" aria-label={say(p.text)} defaultChecked={i === 0} />
                <img src={base + p.src} width={p.w} height={p.h} style={{ objectPosition: p.at }} alt="" loading="lazy" />
                <span>{say(p.text)}</span>
              </label>
            ))}
          </fieldset>
        </section>
      <section id="contact">
        <style>{talk}</style>
        <h2>{say(contactUi.title)}</h2>
        <p className="sub">{say(contactUi.lead)}</p>
        <div className="reach">
          <div className="chat">
            <p className="who"><img src={base + "abbas-face.webp"} width={168} height={168} alt="" loading="lazy" /><b>{say(ui.name)}</b><span>{say(ui.role)}</span></p>
            <p className="bubble">{say(contactUi.hello)}</p>
            <fieldset className="topics">
              <legend className="unseen">{say(contactUi.topic)}</legend>
              {topics.map((x, i) => <label key={x.id}><input type="radio" name="topic" id={"ask-" + x.id} aria-controls={"say-" + x.id} defaultChecked={i === 0} />{say(x.name)}</label>)}
            </fieldset>
            <div className="turns">
              {topics.map((x) => (
                <div key={x.id} id={"say-" + x.id} className="turn">
                  <div className="says">
                    <p className="bubble"><span className="typing" aria-hidden="true"><i /><i /><i /></span><span>{say(x.reply)}</span></p>
                    {x.id === "cv" && <a className="file" {...pdf} aria-label={say(ui.getResume)}><i>PDF</i><b dir="ltr">{resume.save}</b><span>{say(resume.about)}</span><Icon name="Download" /></a>}
                  </div>
                  <div className="draft">
                    <h3>{say(contactUi.draft)}</h3>
                    <p>{say(x.draft)}</p>
                    <a className="send" href={`${contacts[0].href}?text=${encodeURIComponent(say(x.draft))}`}><Icon name="WhatsApp" />{say(contactUi.whatsapp)}</a>
                    <a className="send plain" href={`mailto:${email}?subject=${encodeURIComponent(say(x.subject))}&body=${encodeURIComponent(say(x.draft))}`}><Icon name="Email" />{say(contactUi.email)}</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <svg className="fan wide" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{middles(ways.length).map((y, i) => <path key={i} className={"way-" + i} d={`M0 50C60 50 35 ${y.toFixed(1)} 100 ${y.toFixed(1)}`} />)}</svg>
          <svg className="fan tall" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{middles(ways.length).map((x, i) => <path key={i} className={"way-" + i} d={`M50 0C50 60 ${x.toFixed(1)} 35 ${x.toFixed(1)} 100`} />)}</svg>
          <ul className="ways" aria-label={say(contactUi.links)}>
            {ways.map((w, i) => <li key={w.label.en}><a href={w.href} id={"way-" + i}><i><Icon name={w.label.en} /></i><b>{say(w.label)}</b><span dir="ltr">{w.value}</span></a></li>)}
          </ul>
        </div>
      </section>
      </main>
      <footer>
        <div className="last">
          <p>© {new Date().getFullYear()} {say(ui.name)}</p>
          <a className="get" {...pdf}><Icon name="Download" />{say(ui.getResume)}</a>
          <a className="up" href="#main">{say(ui.up)}<i><Icon name="Up" /></i></a>
        </div>
        <p className="sign" aria-hidden="true">{say(ui.name).split(" ").map((w) => <span key={w}>{w}</span>)}</p>
      </footer>
    </>
  );
}

function Plate({ logo }: { logo: Logo }) {
  return "src" in logo
    ? <span className="plate"><img src={base + logo.src} alt="" loading="lazy" /></span>
    : <span className="plate" style={{ color: logo.tint }}><Icon name={logo.icon} /></span>;
}

/** The logos of a group's tools, for the ones that have a logo. The names are in the list below them. */
function Logos({ tools }: { tools: (string | Text)[] }) {
  return <span className="logos" aria-hidden="true">{tools.map((x) => typeof x === "string" && x !== "React Native" && <Icon key={x} name={x} />)}</span>;
}

/** The line that runs under a group's name and into the middle of the map. */
function Wire({ lit }: { lit?: boolean }) {
  return <svg className={lit ? "wire lit" : "wire"} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H80C91 0 89 100 100 100" /></svg>;
}

/** Where the work wire runs in each stage, as a percentage across. The study wire mirrors it, so they cross between stages. */
const side = (stage: number) => (stage % 2 ? 35 : 65);

/** A stretch of the two wires: unlit, lit as far as you've read, and the pulse of light at that point. */
function Wires({ from, to }: { from: number; to: number }) {
  const path = (a: number, b: number) => (a === b ? `M${a} 0V100` : `M${a} 0C${a} 55 ${b} 45 ${b} 100`);
  return (
    <div className={"wires" + (from === to ? "" : " bend")} aria-hidden="true">
      {["unlit", "lit", "pulse"].map((layer) => (
        <svg key={layer} className={layer} viewBox="0 0 100 100" preserveAspectRatio="none">
          <path className="study" d={path(100 - from, 100 - to)} />
          {from + to === 100 && <path className="gap" d={`M${from * 0.62 + to * 0.38} 44L${from * 0.38 + to * 0.62} 56`} />}
          <path className="work" d={path(from, to)} />
        </svg>
      ))}
    </div>
  );
}

function Card({ kind, stop, say }: { kind: string; stop: Stop; say: (x: Text) => string }) {
  return (
    <article className={"stop " + kind}>
      <i className="node" aria-hidden="true" />
      <div className="card">
        <header>
          <Plate logo={stop.logo} />
          <p className="when">{say(stop.when)}</p>
          <h3>{say(stop.title)}</h3>
          <p className="place"><bdi>{say(stop.place)}</bdi></p>
          <p>{say(stop.where)}</p>
        </header>
        {stop.numbers && <ul className="numbers">{stop.numbers.map((n) => <li key={n.value}><b dir="ltr">{n.value}</b> {say(n.label)}</li>)}</ul>}
        {stop.lines.length > 0 && <ul className="lines">{stop.lines.map((l) => <li key={l.skill.en}><strong>{say(l.skill)}</strong>{say(l.text)}</li>)}</ul>}
      </div>
    </article>
  );
}

/** The middle of each of n steps that share a column, as a percentage. */
const middles = (n: number) => Array.from({ length: n }, (_, i) => ((i + 0.5) / n) * 100);
/** Which step connects to which: side by side when both columns match, otherwise each to all. */
const pairs = (a: number, b: number) => middles(a).flatMap((y1, i) => middles(b).filter((_, j) => a !== b || i === j).map((y2) => [y1, y2]));

/** A project's architecture as a diagram. The wires are drawn twice: for wide and for narrow layouts. */
function Flow({ flow, say }: { flow: Step[][]; say: (x: Text) => string }) {
  return (
    <ol className="flow">
      {flow.map((col, i) => (
        <li key={i} style={{ "--i": i } as CSSProperties}>
          {i > 0 && (
            <>
              <svg className="link across" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{pairs(flow[i - 1].length, col.length).map(([a, b]) => <path key={a + "-" + b} d={`M0 ${a.toFixed(1)}` + (a === b ? "H100" : `C55 ${a.toFixed(1)} 45 ${b.toFixed(1)} 100 ${b.toFixed(1)}`)} />)}</svg>
              <svg className="link down" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{pairs(flow[i - 1].length, col.length).map(([a, b]) => <path key={a + "-" + b} d={`M${a.toFixed(1)} 0` + (a === b ? "V100" : `C${a.toFixed(1)} 55 ${b.toFixed(1)} 45 ${b.toFixed(1)} 100`)} />)}</svg>
            </>
          )}
          <div className="col">{col.map((n) => <span key={n.text.en}><b className={n.kind as Kind | undefined}>{say(n.text)}</b></span>)}</div>
        </li>
      ))}
    </ol>
  );
}

/** The same architecture as a tiny picture, so every project has its own shape in the list. */
function Glyph({ flow }: { flow: Step[][] }) {
  const x = (i: number) => 5 + (i * 62) / (flow.length - 1), y = (p: number) => 2 + p * 0.4;
  return (
    <svg className="glyph" viewBox="0 0 72 44" aria-hidden="true">
      <path d={flow.slice(1).flatMap((col, i) => pairs(flow[i].length, col.length).map(([a, b]) => `M${x(i).toFixed(1)} ${y(a).toFixed(1)}L${x(i + 1).toFixed(1)} ${y(b).toFixed(1)}`)).join("")} />
      {flow.flatMap((col, i) => middles(col.length).map((m, k) => <circle key={i + "-" + k} className={col[k].kind} cx={x(i).toFixed(1)} cy={y(m).toFixed(1)} r="3.2" />))}
    </svg>
  );
}
