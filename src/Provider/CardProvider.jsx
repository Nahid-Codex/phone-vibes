import React, { useEffect, useState } from "react";
import { CartContext } from "./Contexts";
import { getCard } from "../utilities";

const CardProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  useEffect(() => {
    setCart(getCard);
  }, []);
  return (
    <CartContext.Provider value={{ cart, setCart }}>
      {children}
    </CartContext.Provider>
    // <CartContext.Provider value={{cart,setCart}}>
    //     {children}
    // </CartContext.Provider>
  );
};

export default CardProvider;
