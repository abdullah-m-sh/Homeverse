import { Helmet } from "react-helmet-async";
import RentItems from "../components/RentAll_Items/RentItems";

export default function Rent() {
  return (
    <div>
      <Helmet>
        <title>Homeverse - Rent</title>
      </Helmet>
      <RentItems />
    </div>
  );
}
