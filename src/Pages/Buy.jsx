import { Helmet } from "react-helmet-async";
import BuyItem from "../components/BuyAll_Items/BuyItem";

export default function Buy() {
  return (
    <div>
      <Helmet>
        <title>Homeverse - Buy</title>
      </Helmet>
      <BuyItem />
    </div>
  );
}
