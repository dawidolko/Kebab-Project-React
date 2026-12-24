import React from "react";
import { useCart } from "../../context/CartContext";
import { productData } from "../Products/data";
import { FeatureContainer, FeatureButton } from "./Feature";

const Feature = () => {
  const { addItem } = useCart();

  return (
    <FeatureContainer>
      <h2>Kebab of the Day</h2>
      <p>
        Juicy lamb kebab served with hummus, fresh veggies, and our signature
        garlic sauce
      </p>
      <FeatureButton type="button" onClick={() => addItem(productData[0])}>
        Add it to the cart</FeatureButton>
    </FeatureContainer>
  );
};

export default Feature;
