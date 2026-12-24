/* What is real here, what is invented, and how the picture is drawn. */
import React from "react";
import Button from "../components/ui/Button.js";
import { PageHead } from "../components/ui/Page.js";

export default function About() {
  return (
    <div className="wrap page">
      <PageHead steps={[{ name: "About" }]} title="About this demonstration restaurant">
        Kebab House shows how ordering food can feel when you see what you are putting together. The restaurant does not exist.
      </PageHead>
      <div className="guide">
        <div className="guide__side">
          <div className="guide__picture tile-pink"><img src="/drawings/about.svg" alt="A pita taken apart into its layers" width="420" height="420" /></div>
        </div>
        <div className="prose">
          <section>
            <h2>What is invented</h2>
            <p>The restaurant, its dishes and its prices. No order leaves your browser, nobody cooks and no payment is taken. There is no address and no phone number, because there is no kitchen behind them.</p>
          </section>
          <section>
            <h2>What works for real</h2>
            <p>The builder, the prices worked out from the menu, the cart, the party calculator and the order summary do exactly what they would do in a working restaurant. The guides are general kitchen knowledge and hold for any kebab.</p>
          </section>
          <section>
            <h2>How the kebab is drawn</h2>
            <p>There are no photographs on this site. Every tomato, onion ring and crumb is drawn by code as vector shapes, layer by layer, so the builder can put any combination together and take it apart again. The same code draws the dishes of the menu, the pictures in the cart and the one you can save.</p>
          </section>
          <section>
            <h2>Allergens</h2>
            <p>This menu has no allergen data, so the site shows none. It would be easy to guess and wrong to do so. In a real restaurant, always ask the staff.</p>
          </section>
          <section>
            <h2>Where your data stays</h2>
            <p>Your cart and the light or dark look are kept in the memory of this browser. The site has no server of its own, no accounts, no cookies and no visitor counting. Clear the site data in your browser and nothing is left.</p>
          </section>
          <section>
            <h2>Who made it</h2>
            <p>
              Designed and written by <a href="https://dawidolko.pl">Dawid Olko</a>. The{" "}
              <a href="https://github.com/dawidolko/Kebab-Project-React">code is on GitHub</a> under the MIT licence, and the typeface is{" "}
              <a href="/fonts/OFL-kanit.txt">Kanit</a> under the Open Font License.
            </p>
          </section>
          <Button to="/" size="l">Build a kebab</Button>
        </div>
      </div>
    </div>
  );
}
