import { PropertiesBuy } from "../../assets/homesApi";
import PropertiesBuyCard from "../PropertiesBuyCard/PropertiesBuyCard";
import "./BuyItem.css";

export default function BuyItem() {
  return (
    <div className="BuyItem">
      <div className="container">
        <div className="BuyItem-titles">
          <h3>Properties For Buy</h3>
          <h1>Leatest News Feeds</h1>
        </div>
        <div className="all-cards-BuyItem">
          {PropertiesBuy.map((Propertie) => (
            <PropertiesBuyCard key={Propertie.id} Propertie={Propertie} />
          ))}
        </div>
      </div>
    </div>
  );
}
