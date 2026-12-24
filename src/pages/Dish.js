/* One dish: large picture, sizes, what is in it and what to read next. */
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { guideItems, partyItem } from "../components/layout/navigation.js";
import DishCard from "../components/menu/DishCard.js";
import Button from "../components/ui/Button.js";
import { Choices } from "../components/ui/Fields.js";
import { Faq, PictureLink, Trail } from "../components/ui/Page.js";
import { useToast } from "../components/ui/Toast.js";
import { dishTexts } from "../content/dishes.js";
import { useCart } from "../context/CartContext.js";
import { nameOf, sizes } from "../data/ingredients.js";
import { findDish, menu } from "../data/menu.js";
import { toQuery } from "../lib/build.js";
import { dishPrice } from "../lib/cart.js";
import { formatPrice } from "../lib/money.js";
import { findRoute } from "../routes.js";

export default function Dish({ slug }) {
  const dish = findDish(slug);
  const text = dishTexts[slug];
  const [size, setSize] = useState("regular");
  const cart = useCart();
  const toast = useToast();
  useEffect(() => setSize("regular"), [slug]);

  const others = menu.filter((item) => item.slug !== slug && item.kind === dish.kind);
  /* A kebab leads on to its guide, a dessert to feeding more people. */
  const next = guideItems.find((item) => item.to === text.related[0]) ?? partyItem;
  const add = () => {
    cart.add({ slug, size });
    toast(`${dish.name} is in the cart`, { label: "Open", run: cart.open });
  };

  return (
    <div className="wrap page">
      <Trail steps={[{ name: "Menu", to: "/menu/" }, { name: dish.name }]} />
      <div className="one">
        <div className={`one__picture tile-${dish.tile}`}>
          <img src={`/drawings/${slug}.svg`} alt={`${dish.name}: ${dish.desc}`} width="720" height="720" />
        </div>
        <div className="one__text">
          <h1 tabIndex={-1}>{dish.name}</h1>
          <p className="lead">{dish.desc}</p>
          {dish.build && (
            <>
              <ul className="chips">
                {dish.build.parts.map((id) => (
                  <li key={id}><img src={`/drawings/bits/${id}.svg`} alt="" width="36" height="36" />{nameOf(id)}</li>
                ))}
              </ul>
              <Choices legend="Size" name="size" value={size} onChange={setSize}
                options={sizes.map((item) => ({ id: item.id, name: item.name, note: formatPrice(dishPrice(dish, item.id)) }))} />
            </>
          )}
          <div className="one__buy">
            <p className="price price--big">{formatPrice(dishPrice(dish, size))}</p>
            <Button size="l" icon="cart" onClick={add}>Add to cart</Button>
            {dish.build && <Button size="l" look="line" to={`/?${toQuery({ ...dish.build, size })}`}>Change it</Button>}
          </div>
          <p className="small">A demonstration menu: nothing is cooked, sent or paid.</p>
        </div>
      </div>

      <div className="prose-pair section">
        {text.sections.map((section) => (
          <section key={section.title} className="prose">
            <h2>{section.title}</h2>
            {section.text.map((row) => <p key={row}>{row}</p>)}
          </section>
        ))}
      </div>

      <div className="section"><Faq items={text.faq} /></div>

      <section className="section">
        <h2>{dish.kind === "kebab" ? "Other kebabs" : "Other desserts"}</h2>
        <div className="dishes">
          {others.map((item) => <DishCard key={item.slug} dish={item} />)}
          <PictureLink item={next} />
        </div>
        <p className="next">
          Read next:{" "}
          {text.related.filter((path) => path !== next.to).map((path, i) => (
            <React.Fragment key={path}>
              {i > 0 && ", "}
              <Link to={path}>{findRoute(path).title}</Link>
            </React.Fragment>
          ))}
        </p>
      </section>
    </div>
  );
}
