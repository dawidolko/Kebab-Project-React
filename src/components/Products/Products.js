/* One section of the menu: a heading and the product cards with their add buttons.
   ProductsHeading: A section heading, not the page title — the hero owns the single h1. */
import styled from "styled-components";

export const ProductsContainer = styled.div`
  width: 100vw;
  min-height: 100%;
  padding: 4rem calc((100vw - 1300px) / 2);
  background: #2c1a0f;
  color: #fff;
`;

export const ProductWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin: 0 auto;
`;

export const ProductCard = styled.div`
  display: flex;
  flex-direction: column;
  margin: 0 2rem;
  line-height: 1.6;
  width: 300px;
`;

export const ProductImg = styled.img`
  height: 300px;
  min-width: 300px;
  max-width: 100%;
  box-shadow: 8px 8px #d2691e;
  object-fit: cover;
  transition:
    transform 0.25s ease-out,
    box-shadow 0.25s ease-out;

  @media (prefers-reduced-motion: no-preference) {
    ${ProductCard}:hover & {
      transform: translate(-3px, -3px);
      box-shadow: 12px 12px #d2691e;
    }
  }
`;

export const ProductsHeading = styled.h2`
  font-size: clamp(2rem, 2.5vw, 3rem);
  text-align: center;
  margin-bottom: 2.5rem;
  color: #f8e9d2;
`;

export const ProductTitle = styled.h2`
  font-weight: 400;
  font-size: 1.5rem;
  color: #fff2e6;
`;

export const ProductInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.75rem 1rem 1.5rem;
  text-align: center;
`;

export const ProductDesc = styled.p`
  margin: 0.4rem 0 auto;
  padding-bottom: 0.8rem;
  font-size: 1.05rem;
  color: #fce8d5;
`;

export const ProductPrice = styled.p`
  margin-bottom: 1rem;
  font-size: 2rem;
  color: #ffc26f;
`;

export const ProductButton = styled.button`
  font-size: 1rem;
  padding: 0.85rem 3.5rem;
  border: none;
  background: #b4581a;
  color: #fff;
  transition: 0.2s ease-out;
  border-radius: 4px;

  &:hover {
    background: #b22222;
    color: #fff;
    cursor: pointer;
  }
`;
