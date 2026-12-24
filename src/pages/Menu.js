/* The whole menu with a filter and the table of sizes. */
import React, { useState } from "react";
import DishCard from "../components/menu/DishCard.js";
import SizeTable from "../components/menu/SizeTable.js";
import Button from "../components/ui/Button.js";
import { Choices } from "../components/ui/Fields.js";
import { PageHead } from "../components/ui/Page.js";
import { menu } from "../data/menu.js";

const filters = [
  { id: "all", name: "All" },
  { id: "kebab", name: "Kebabs" },
  { id: "dessert", name: "Desserts" },
];

export default function Menu() {
  const [kind, setKind] = useState("all");
  const shown = menu.filter((dish) => kind === "all" || dish.kind === kind);
  return (
    <div className="wrap page">
      <PageHead steps={[{ name: "Menu" }]} title="Menu with prices">
        Three kebabs, three desserts. Every kebab opens in the builder, where you can change the bread, the filling and the size.
      </PageHead>
      <div className="filter">
        <Choices legend="Show" hideLegend name="kind" options={filters} value={kind} onChange={setKind} />
      </div>
      <p className="sr" role="status">{shown.length} dishes shown</p>
      <div className="dishes">
        {shown.map((dish, i) => <DishCard key={dish.slug} dish={dish} level="h2" first={i === 0} />)}
      </div>
      <section className="section split">
        <div>
          <h2>Kebab prices by size</h2>
          <p className="lead">Small is three quarters of a regular kebab, large is one and a half. The price takes the same share, rounded to a cent.</p>
          <p className="gap">Vegetables and sauces cost nothing extra, however many you choose. Press a price to open that kebab.</p>
          <Button to="/" look="line">Build your own</Button>
        </div>
        <SizeTable />
      </section>
    </div>
  );
}
