import styled from "styled-components";
import { FaUtensils } from "react-icons/fa";

export const Nav = styled.nav`
  background: transparent;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 2rem;
  font-weight: 700;

  @media screen and (max-width: 480px) {
    padding: 0 1.25rem;
  }
`;

export const NavLink = styled.a`
  color: #fff;
  font-size: 2rem;
  text-decoration: none;
  cursor: pointer;
`;

export const NavGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const NavIcon = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 44px;
  padding: 6px 0 6px 10px;
  border: none;
  background: transparent;
  cursor: pointer;
  color: #fff;
  font: inherit;
  font-size: 1rem;
  transition: color 0.2s ease-out;

  &:hover {
    color: #ffc26f;
  }
`;

export const Bars = styled(FaUtensils)`
  font-size: 1.6rem;
`;
