import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import MenuList from "../components/menu/MenuList";
import React from "react";


export default function Menu() {
  return (
    <>
      <Header />

      <div className="container mt-4">
        <h1 className="mb-3">Menu</h1>
        <MenuList />
      </div>

    </>
  );
}
