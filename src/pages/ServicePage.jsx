import React from "react";
import { Link, useParams } from "react-router-dom";
import Icon, { SERVICE_ICONS } from "@/components/Icons";
import { CheckList, CTA, Eyebrow, FAQ, ServiceCards } from "@/components/Sections";
import { useSEO } from "@/hooks/useSEO";
import { serviceBySlug } from "@/content/services";
import { SOFTWARE, SOFTWARE_TEXT_ONLY } from "@/content/site";
import NotFound from "@/pages/NotFound";

const LOGOS = Object.fromEntries(SOFTWARE.map((s) => [s.name, s.logo]));

export default function ServicePage() {
  const { slug } = useParams();
  const s = serviceBySlug[slug];
  useSEO();
  if (!s) return <NotFound />;

  return (
    <>
      <section className="page-hero">
        <div className="grid-bg" />
        <div className="container">
          <div>
            <ol className="crumbs" aria-label="Breadcrumb">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/services/">Services</Link>
              </li>
              <li aria-current="page">{s.name}</li>
            </ol>
            <h1>{s.h1}</h1>
            <p className="lead">{s.intro}</p>
            <div className="btn-row" style={{ marginTop: 28 }}>
              <Link to="/contact-us/" className="btn btn-primary">
                Contact us <Icon name="arrow" />
              </Link>
            </div>
          </div>
          <div className="svc-hero-photo">
            <img src={`/images/photos/svc-${s.slug}.jpg`} alt="" width="800" height="498" />
            <span className="glyph">
              <Icon name={SERVICE_ICONS[s.slug]} />
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split top">
          <div>
            <h2>
              Is this <span className="hl">right for you?</span>
            </h2>
            <p className="lead">{s.whoFor}</p>
          </div>
          <div className="signs">
            <h3>Signs it's time to get help</h3>
            <CheckList items={s.signs} />
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <h2>
              What we <span className="hl">handle</span>
            </h2>
          </div>
          <div className="grid grid-4">
            {s.includes.map((i) => (
              <div className="card detail" key={i.title}>
                <Icon name="check" />
                <h3>{i.title}</h3>
                <p>{i.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>
              How it <span className="hl">works</span>
            </h2>
          </div>
          <ol className="steps">
            {s.steps.map((st, n) => (
              <li key={st.title}>
                <span className="num">{n + 1}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section alt">
        <div className="container split">
          <div>
            <Eyebrow>Software</Eyebrow>
            <h2>
              Done in the tools <span className="hl">you already use</span>
            </h2>
            <p className="lead">{s.softwareNote}</p>
          </div>
          <ul className="logo-grid">
            {s.software.map((name) =>
              LOGOS[name] ? (
                <li key={name}>
                  <img src={LOGOS[name]} alt={name} width="130" height="28" loading="lazy" />
                </li>
              ) : SOFTWARE_TEXT_ONLY.includes(name) ? (
                <li key={name}>
                  <span className="txt">{name}</span>
                </li>
              ) : null
            )}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container split top">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2>
              {s.name}: <span className="hl">common questions</span>
            </h2>
          </div>
          <FAQ items={s.faqs} />
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <Eyebrow>Related services</Eyebrow>
            <h2>Often combined with</h2>
          </div>
          <ServiceCards slugs={s.related} cols={3} badges={false} />
        </div>
      </section>

      <CTA title={`Talk to us about ${s.name.toLowerCase()}`} />
    </>
  );
}
