/* The home page: the builder first, then the menu it takes its prices from. */
import React from "react";
import Builder from "../components/builder/Builder.js";
import { guideItems } from "../components/layout/navigation.js";
import DishCard from "../components/menu/DishCard.js";
import SizeTable from "../components/menu/SizeTable.js";
import Button from "../components/ui/Button.js";
import { Faq, PictureLink } from "../components/ui/Page.js";
import { homeFaq } from "../content/guides.js";
import { nameOf } from "../data/ingredients.js";
import { desserts, dishOfTheDay, kebabs } from "../data/menu.js";
import { priceOf, toQuery } from "../lib/build.js";
import { formatPrice } from "../lib/money.js";

export default function Home() {
  return (
    <>
      <Builder>
        <h1 tabIndex={-1}>Build your own kebab</h1>
        <p>Choose the layers and watch them land. The price follows the menu.</p>
      </Builder>

      <section className="wrap section" id="menu">
        <h2>Straight from the menu</h2>
        <div className="dishes">
          {kebabs.map((dish) => <DishCard key={dish.slug} dish={dish} />)}
        </div>
      </section>

      <section className="day">
        <div className="wrap day__grid">
          <img src="/drawings/kebab-of-the-day.svg" alt="The kebab of the day taken apart into its layers" width="400" height="800" loading="lazy" />
          <div>
            <h2>{dishOfTheDay.name}</h2>
            <p className="lead">{dishOfTheDay.desc}</p>
            <ul className="chips">
              {dishOfTheDay.build.parts.map((id) => (
                <li key={id}><img src={`/drawings/bits/${id}.svg`} alt="" width="36" height="36" loading="lazy" />{nameOf(id)}</li>
              ))}
            </ul>
            <p className="price price--big">{formatPrice(priceOf(dishOfTheDay.build))}</p>
            <Button to={`/?${toQuery(dishOfTheDay.build)}`} size="l">Open it in the builder</Button>
          </div>
        </div>
      </section>

      <section className="wrap section" id="desserts">
        <h2>Something sweet after it</h2>
        <div className="dishes">
          {desserts.map((dish) => <DishCard key={dish.slug} dish={dish} />)}
        </div>
      </section>

      <section className="wrap section split">
        <div>
          <h2>One menu, three sizes</h2>
          <p className="lead">
            A filling costs what its dish costs. Two fillings cost the middle of both. Bread, vegetables and sauces are in the price, and a size changes the food and the price by the same share.
          </p>
          <Button to="/party-calculator/" look="line">Count it for a group</Button>
        </div>
        <SizeTable />
      </section>

      <section className="wrap section">
        <h2>Worth knowing</h2>
        <div className="picture-links">
          {guideItems.map((item) => <PictureLink key={item.to} item={item} />)}
        </div>
      </section>

      <div className="wrap section"><Faq title="Before you ask" items={homeFaq} /></div>
    </>
  );
}
