/* The builder: the picture, what goes in, the price, and the way to the cart. */
import React, { useEffect, useLayoutEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext.js";
import { copyText } from "../../lib/browser.js";
import { defaultBuild, describeBuild, fromQuery, nameBuild, priceOf, priceSteps, surprise, toQuery } from "../../lib/build.js";
import { lineOf } from "../../lib/cart.js";
import { formatPrice } from "../../lib/money.js";
import Button, { IconButton } from "../ui/Button.js";
import { useToast } from "../ui/Toast.js";
import Options from "./Options.js";
import { savePicture } from "./savePicture.js";
import Stage from "./Stage.js";
import "../../styles/builder.css";

export default function Builder({ children }) {
  const { search } = useLocation();
  const [build, setBuild] = useState(defaultBuild);
  const [apart, setApart] = useState(false);
  const [settled, setSettled] = useState(false);
  const cart = useCart();
  const toast = useToast();

  /* The page arrives with the first kebab of the menu in it, so an address is read afterwards. */
  useLayoutEffect(() => {
    const wanted = fromQuery(search);
    if (wanted) setBuild(wanted);
  }, [search]);

  /* Layers land one after another only on arrival. Later ones land at once. */
  useEffect(() => {
    const timer = setTimeout(() => setSettled(true), 2600);
    return () => clearTimeout(timer);
  }, []);

  const change = (next) => {
    setSettled(true);
    setBuild(next);
  };

  const share = async () => {
    const address = `${window.location.origin}/?${toQuery(build)}`;
    toast((await copyText(address)) ? "Link to this kebab copied" : address);
  };

  const save = async () => {
    try {
      await savePicture(build);
      toast("Picture saved");
    } catch {
      toast("This browser could not draw the picture");
    }
  };

  const isDefault = toQuery(build) === toQuery(defaultBuild);

  return (
    <section className="builder" data-settled={settled || undefined} aria-label="Kebab builder">
      <div className="builder__head">{children}</div>

      <div className="stage">
        <Stage build={build} apart={apart} />
        <div className="stage__tools">
          <Button look="plain" icon="layers" aria-pressed={apart} onClick={() => { setSettled(true); setApart(!apart); }}>
            {apart ? "Put together" : "Take apart"}
          </Button>
          <div className="stage__icons">
            <IconButton icon="shuffle" label="Surprise me" onClick={() => change(surprise())} />
            <IconButton icon="undo" label="Start again" disabled={isDefault} onClick={() => change(defaultBuild)} />
            <IconButton icon="link" label="Copy a link" onClick={share} />
            <IconButton icon="picture" label="Save as a picture" onClick={save} />
          </div>
        </div>
      </div>

      <div className="builder__choose">
        <Options build={build} onChange={change} />
      </div>

      <p className="sr" aria-live="polite">
        {`${nameBuild(build)}: ${describeBuild(build)}. ${formatPrice(priceOf(build))}`}
      </p>
      <div className="bill">
        <div className="bill__what">
          <p className="bill__name">{nameBuild(build)}</p>
          <p className="bill__steps">
            {priceSteps(build).map((step, i) => (
              <span key={step.label}>
                {i > 0 && (step.amount < 0 ? " − " : " + ")}
                {step.label} <b>{formatPrice(Math.abs(step.amount))}</b>
              </span>
            ))}
          </p>
        </div>
        <p className="bill__price">{formatPrice(priceOf(build))}</p>
        <Button
          size="l"
          icon="cart"
          onClick={() => {
            cart.add(lineOf(build));
            cart.open();
          }}>
          Add to cart
        </Button>
      </div>
    </section>
  );
}
