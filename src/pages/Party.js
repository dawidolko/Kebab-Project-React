/* The party calculator: guests in, kebabs, price and shopping list out. */
import React, { useMemo, useState } from "react";
import Button from "../components/ui/Button.js";
import { Choices, Slider, Switch } from "../components/ui/Fields.js";
import { Faq, PageHead } from "../components/ui/Page.js";
import { partyFaq } from "../content/guides.js";
import { useCart } from "../context/CartContext.js";
import { mains, sizes } from "../data/ingredients.js";
import { desserts } from "../data/menu.js";
import { lineOf } from "../lib/cart.js";
import { formatPrice } from "../lib/money.js";
import { MOST_GUESTS, planParty } from "../lib/party.js";

const kilos = (grams) => (grams >= 1000 ? `${grams / 1000} kg` : `${grams} g`);

export default function Party() {
  const [guests, setGuests] = useState(12);
  const [size, setSize] = useState("regular");
  const [shares, setShares] = useState({ lamb: 4, chicken: 5, falafel: 3 });
  const [sweet, setSweet] = useState(false);
  const cart = useCart();
  const plan = useMemo(
    () => planParty({ guests, size, shares, desserts: sweet ? desserts.map((dish) => dish.slug) : null }),
    [guests, size, shares, sweet],
  );
  const nobody = plan.lines.length === 0;

  const addAll = () => {
    plan.lines.forEach((line) => cart.add({ ...lineOf(line.build), qty: line.qty }));
    plan.sweets.forEach((line) => cart.add({ slug: line.slug, size: "regular", qty: line.qty }));
    cart.open();
  };

  return (
    <div className="wrap page">
      <PageHead steps={[{ name: "Party calculator" }]} title="How much kebab per person?">
        One regular kebab for a hungry adult is the rule. Set the guests and what they like, and the rest is counted for you.
      </PageHead>

      <div className="party">
        <form className="party__set" onSubmit={(event) => event.preventDefault()} aria-label="Guests and what they eat">
          <Slider id="guests" label="Guests" min={1} max={MOST_GUESTS} value={guests} onChange={setGuests} />
          <Choices legend="Size for everyone" name="party-size" value={size} onChange={setSize}
            options={sizes.map((item) => ({ id: item.id, name: item.name, note: item.note }))} />
          <fieldset className="party__shares">
            <legend className="group-title">What they like <span>more to the right, more of it</span></legend>
            {mains.map((item) => {
              const count = plan.lines.find((line) => line.id === item.id)?.qty ?? 0;
              return (
                <Slider key={item.id} id={`share-${item.id}`} label={item.name} min={0} max={10} value={shares[item.id]}
                  show={`${count} of ${guests}`} onChange={(value) => setShares({ ...shares, [item.id]: value })} />
              );
            })}
          </fieldset>
          <Switch label="A dessert for everyone" checked={sweet} onChange={setSweet} />
        </form>

        <section className="party__out" aria-labelledby="plan">
          <h2 id="plan">You need</h2>
          {nobody ? (
            <p className="lead">Move at least one of the three sliders to the right.</p>
          ) : (
            <>
              <ul className="party__lines">
                {plan.lines.map((line) => (
                  <li key={line.id}>
                    <img src={`/drawings/bits/${line.id}.svg`} alt="" width="56" height="56" />
                    <b>{line.qty}</b>
                    <span>{line.name.toLowerCase()} {line.qty === 1 ? "kebab" : "kebabs"} <small>{formatPrice(line.price)} each</small></span>
                    <span>{formatPrice(line.qty * line.price)}</span>
                  </li>
                ))}
                {plan.sweets.map((line) => (
                  <li key={line.slug}>
                    <img src={`/drawings/${line.slug}.svg`} alt="" width="56" height="56" />
                    <b>{line.qty}</b>
                    <span>{line.name} <small>{formatPrice(line.price)} each</small></span>
                    <span>{formatPrice(line.qty * line.price)}</span>
                  </li>
                ))}
              </ul>
              <p className="total" role="status"><span>Total, {formatPrice(plan.perGuest)} a head</span><b>{formatPrice(plan.total)}</b></p>
              <Button size="l" icon="cart" className="fill" onClick={addAll}>Put it all in the cart</Button>
              <div className="party__shop">
                <h3>Making it at home instead?</h3>
                <ul className="bullets">
                  {plan.shopping.lamb > 0 && <li>{kilos(plan.shopping.lamb)} of raw boneless lamb</li>}
                  {plan.shopping.chicken > 0 && <li>{kilos(plan.shopping.chicken)} of raw boneless chicken</li>}
                  {plan.shopping.falafel > 0 && <li>{plan.shopping.falafel} falafel balls, five to a regular portion</li>}
                  <li>{guests} {guests === 1 ? "piece" : "pieces"} of bread, and a few spare ones</li>
                </ul>
                <p className="small">A rule of thumb for cooking: 200 g of raw meat to a regular portion.</p>
              </div>
            </>
          )}
        </section>
      </div>
      <div className="section"><Faq items={partyFaq} /></div>
    </div>
  );
}
