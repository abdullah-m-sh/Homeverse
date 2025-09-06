import { PropertiesBuy } from "../../assets/homesApi";
import PropertiesRentCard from "../PropertiesRentCard/PropertiesRentCard";
import './RentItems.css'

export default function RentItems() {
  return (
<div className="RentItems">
      <div className="container">
        <div className="RentItems-titles">
          <h3>Properties For Rent</h3>
          <h1>Leatest News Feeds</h1>
        </div>
        <div className="all-cards-RentItems">
          {PropertiesBuy.map((Propertie) => (
            <PropertiesRentCard key={Propertie.id} Propertie={Propertie} />
          ))}
        </div>
      </div>
    </div>
  )
}