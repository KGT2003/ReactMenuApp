import React from "react";

function MenuItem({ itemId, itemPrice, itemName, itemDescription }) {
  return (
    <div className="menu-item" id={`menu-item-${itemId}`}>
      <MenuItem key ={itemId} itemId = {itemId} itemPrice = {itemPrice} itemName = {itemName} itemDescription = {itemDescription}/>
      <span>${itemPrice}</span>
      <h2>{itemName}</h2>
      <p>{itemDescription}</p>
      <button>Add to Cart</button>
    </div>
  );
}

export default MenuItem;