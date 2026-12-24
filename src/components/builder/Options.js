/* Everything the visitor chooses from: bread, filling, vegetables, sauces and size. */
import React from "react";
import { breads, mains, sauces, sizes, vegetables } from "../../data/ingredients.js";
import { priceOf, togglePart } from "../../lib/build.js";
import { formatPrice } from "../../lib/money.js";
import Icon from "../ui/Icon.js";

const picture = (name) => `/drawings/bits/${name}.svg`;

function Parts({ title, hint, list, build, onChange }) {
  const chosen = list.filter((item) => build.parts.includes(item.id));
  return (
    <div className="parts" role="group" aria-label={title}>
      <p className="group-title" aria-hidden="true">
        {title} {hint && <span>{hint}</span>}
      </p>
      <div className={`parts__grid${list.length === 3 ? " parts__grid--three" : ""}`}>
        {list.map((item) => {
          const on = chosen.includes(item);
          return (
            <button key={item.id} type="button" className="part" aria-pressed={on} onClick={() => onChange(togglePart(build, item.id))}>
              <img src={picture(item.id)} alt="" width="40" height="40" />
              <span>{item.name}</span>
              <span className="part__mark"><Icon name={on ? "check" : "plus"} size={16} /></span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Options({ build, onChange }) {
  return (
    <div className="options">
      <fieldset className="choices choices--bread">
        <legend className="group-title">Bread</legend>
        <div className="choices__row">
          {breads.map((bread) => (
            <label key={bread.id} className="choice">
              <input type="radio" name="bread" value={bread.id} checked={build.bread === bread.id}
                onChange={() => onChange({ ...build, bread: bread.id })} />
              <span className="choice__box choice__box--picture">
                <img src={picture(bread.id)} alt="" width="44" height="44" />
                <span className="choice__name">{bread.name}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <Parts title="Filling" hint="one, or two for half and half" list={mains} build={build} onChange={onChange} />
      <Parts title="Vegetables" list={vegetables} build={build} onChange={onChange} />
      <Parts title="Sauces" list={sauces} build={build} onChange={onChange} />
      <fieldset className="choices">
        <legend className="group-title">Size</legend>
        <div className="choices__row">
          {sizes.map((size) => (
            <label key={size.id} className="choice">
              <input type="radio" name="size" value={size.id} checked={build.size === size.id}
                onChange={() => onChange({ ...build, size: size.id })} />
              <span className="choice__box">
                <span className="choice__name">{size.name}</span>
                <span className="choice__note">{formatPrice(priceOf({ ...build, size: size.id }))}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
