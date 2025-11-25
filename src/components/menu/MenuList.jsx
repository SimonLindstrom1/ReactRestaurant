import { useEffect, useState } from "react";
import restaurantApi from "../../api/restaurantApi";
import Loader from "../common/Loader";
import MenuItemCard from "./MenuItemCard";
import React from "react";


export default function MenuList() {
  const [menu, setMenu] = useState(null);

  useEffect(() => {
    restaurantApi.getMenu().then(setMenu);
  }, []);

  if (!menu) return <Loader />;

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Menu</h2>
      <div className="row">
        {menu.map((item) => (
          <div className="col-md-4 mb-3" key={item.id}>
            <MenuItemCard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}
