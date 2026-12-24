/* Form controls: text, long text, switch, slider with its value, and a row of choices. */
import React from "react";

export function TextField({ id, label, hint, error, multiline = false, ...rest }) {
  const Control = multiline ? "textarea" : "input";
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Control id={id} className="input" aria-invalid={error ? true : undefined} aria-describedby={described || undefined} {...rest} />
      {hint && !error && <p id={`${id}-hint`} className="field__hint">{hint}</p>}
      {error && <p id={`${id}-error`} className="field__error" role="alert">{error}</p>}
    </div>
  );
}

export function Switch({ label, checked, onChange }) {
  return (
    <label className="switch">
      <input type="checkbox" role="switch" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span className="switch__track" aria-hidden="true" />
      <span>{label}</span>
    </label>
  );
}

export function Slider({ id, label, value, min, max, onChange, show = String(value) }) {
  const share = ((value - min) / (max - min)) * 100;
  return (
    <div className="slider">
      <div className="slider__top">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{show}</output>
      </div>
      <input id={id} type="range" min={min} max={max} value={value} aria-valuetext={show}
        style={{ "--share": `${share}%` }} onChange={(event) => onChange(Number(event.target.value))} />
    </div>
  );
}

/** Radio buttons that read as one control. Options are { id, name, note }. */
export function Choices({ legend, name, options, value, onChange, hideLegend = false }) {
  return (
    <fieldset className="choices">
      <legend className={hideLegend ? "sr" : "group-title"}>{legend}</legend>
      <div className="choices__row">
        {options.map((option) => (
          <label key={option.id} className="choice">
            <input type="radio" name={name} value={option.id} checked={value === option.id} onChange={() => onChange(option.id)} />
            <span className="choice__box">
              <span className="choice__name">{option.name}</span>
              {option.note && <span className="choice__note">{option.note}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
