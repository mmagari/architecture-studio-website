import { Outlet } from "react-router-dom";

import OfferSplit from "../../sections/offer/OfferSplit";

export default function OfferLayout() {
  return (
    <>
      <OfferSplit />
      <Outlet />
    </>
  );
}
