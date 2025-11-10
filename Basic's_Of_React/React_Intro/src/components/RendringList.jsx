import React from "react";

const products = [
  { title: "Cabbage", id: 1 },
  { title: "Garlic", id: 2 },
  { title: "Apple", id: 3 },
];
const listItems = products.map((product) => <li>{product.title}</li>);

export default function RendringList() {
  return (
    <div>
      <ul>{listItems}</ul>
    </div>
  );
}
