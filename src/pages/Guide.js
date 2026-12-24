/* One guide, drawn from src/content/guides.js. */
import React from "react";
import { guideItems } from "../components/layout/navigation.js";
import Button from "../components/ui/Button.js";
import { Faq, PageHead, PictureLink, Table } from "../components/ui/Page.js";
import { findGuide } from "../content/guides.js";
import { toQuery } from "../lib/build.js";

export default function Guide({ slug }) {
  const guide = findGuide(slug);
  const related = guideItems.filter((item) => guide.related.some((name) => item.to.includes(`/${name}/`)));
  return (
    <article className="wrap page">
      <PageHead steps={[{ name: "Guides", to: "/guides/" }, { name: guide.name }]} title={guide.heading}>{guide.lead}</PageHead>
      <div className="guide">
        <div className="guide__side">
          <div className={`guide__picture tile-${guide.tile}`}>
            <img src={`/drawings/${slug}.svg`} alt="" width="420" height="420" />
          </div>
          <Button to={`/?${toQuery(guide.open.build)}`} className="fill">{guide.open.label}</Button>
        </div>
        <div className="prose">
          {guide.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.text?.map((row) => <p key={row}>{row}</p>)}
              {section.table && <Table caption={section.title} head={section.table.head} rows={section.table.rows} />}
              {section.steps && <ol className="steps">{section.steps.map((row) => <li key={row}>{row}</li>)}</ol>}
              {section.list && <ul className="bullets">{section.list.map((row) => <li key={row}>{row}</li>)}</ul>}
            </section>
          ))}
        </div>
      </div>
      <div className="section"><Faq items={guide.faq} /></div>
      <section className="section">
        <h2>Read next</h2>
        <div className="picture-links picture-links--two">
          {related.map((item) => <PictureLink key={item.to} item={item} />)}
        </div>
      </section>
    </article>
  );
}
