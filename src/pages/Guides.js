/* The list of guides. */
import React from "react";
import { guideItems } from "../components/layout/navigation.js";
import { PageHead, PictureLink } from "../components/ui/Page.js";
import Button from "../components/ui/Button.js";

export default function Guides() {
  return (
    <div className="wrap page">
      <PageHead steps={[{ name: "Guides" }]} title="Kebab guides">
        What the names mean, which bread holds what, what sauce is for, and how to save the half you could not finish.
      </PageHead>
      <div className="picture-links picture-links--large">
        {guideItems.map((item) => <PictureLink key={item.to} item={item} />)}
      </div>
      <section className="section split">
        <div>
          <h2>Cooking for a group?</h2>
          <p className="lead">The party calculator turns a number of guests into kebabs, a price from the menu and a shopping list for making them at home.</p>
        </div>
        <div><Button to="/party-calculator/" size="l">Open the calculator</Button></div>
      </section>
    </div>
  );
}
