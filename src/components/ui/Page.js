/* Parts that content pages share: the head with its trail, questions, tables, links on. */
import React from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon.js";

export function Trail({ steps }) {
  return (
    <nav className="trail" aria-label="You are here">
      <ol>
        <li><Link to="/">Home</Link></li>
        {steps.map((step) => (
          <li key={step.name}>
            <Icon name="right" size={16} />
            {step.to ? <Link to={step.to}>{step.name}</Link> : <span aria-current="page">{step.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHead({ steps, title, children }) {
  return (
    <div className="page-head">
      <Trail steps={steps} />
      <h1 tabIndex={-1}>{title}</h1>
      {children && <p className="lead">{children}</p>}
    </div>
  );
}

export function Faq({ title = "Questions", items }) {
  return (
    <section className="faq">
      <h2>{title}</h2>
      <div>
        {items.map(([question, answer]) => (
          <details key={question}>
            <summary>
              <h3>{question}</h3>
              <Icon name="plus" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** A table that becomes labelled rows on a phone. The first column names the row. */
export function Table({ head, rows, caption }) {
  return (
    <div className="table">
      <table>
        <caption className="sr">{caption}</caption>
        <thead>
          <tr>{head.map((name, i) => <th key={name || i} scope="col">{name || <span className="sr">Property</span>}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={typeof row[0] === "string" ? row[0] : row[0].key}>
              {row.map((cell, i) =>
                i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i} data-label={head[i]}>{cell}</td>,
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PictureLink({ item }) {
  return (
    <Link to={item.to} className="picture-link">
      <span className={`picture-link__picture tile-${item.tile}`}>
        <img src={item.picture} alt="" width="280" height="280" loading="lazy" />
      </span>
      <b>{item.name}</b>
      <span>{item.line}</span>
    </Link>
  );
}
