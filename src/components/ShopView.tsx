import React from "react";

import { ShopInfo } from "../data";
import CafeView from "./cafe/CafeView";
import BiryaniView from "./biryani/BiryaniView";
import ShakesView from "./shakes/ShakesView";
import PizzaBurgerView from "./pizzaBurger/PizzaBurgerView";

interface ShopViewProps {
  shop: ShopInfo;
  onBackToStreet: () => void;
}

export default function ShopView({ shop, onBackToStreet }: ShopViewProps) {
  if (shop.id === "cafe") return <CafeView shop={shop} onBackToStreet={onBackToStreet} />;
  if (shop.id === "biryani") return <BiryaniView shop={shop} onBackToStreet={onBackToStreet} />;
  if (shop.id === "icecream&shakes") return <ShakesView shop={shop} onBackToStreet={onBackToStreet} />;
  if (shop.id === "pizza_burger") return <PizzaBurgerView shop={shop} onBackToStreet={onBackToStreet} />;

  // Unknown shop id
  return null;
}

