import React, { useContext } from "react";
import { useLoaderData, useParams } from "react-router";
import PhoneCard from "../../Components/PhoneCard/PhoneCard";
import { IoMdCart } from "react-icons/io";
import { MdBookmarkAdd } from "react-icons/md";
import { NavLink } from "react-router";
import Button from "../../Components/Button/Button";
import { addCard, addFavorite, getCard } from "../../utilities";
import { CartContext } from "../../Provider/Contexts";

const PhoneDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const singlePhone = data.find((phone) => phone.id == id);
  const {
    name,
    brand,
    model,
    price,
    storage,
    camera_info,
    image,
    description,
  } = singlePhone;
  const handleFavorite = () => {
    addFavorite(singlePhone);
  };
  const { setCart } = useContext(CartContext);
  const handleCard = () => {
    console.log("add to card");
    addCard(singlePhone);
    setCart(getCard);
  };

  return (
    <div className="w-full py-12 ">
      <img
        src={image}
        alt=""
        className="w-full mx-auto md:w-auto mb-8 rounded-2xl"
      />
      <div className="mb-8 flex justify-between">
        <h1 className="text-6xl text-gray-900  font-thin">{name}</h1>
        <div className="flex gap-1">
          {/* first btn  */}
          <Button
            onClick={() => handleCard()}
            lavel={<IoMdCart size={20} />}
          ></Button>
          {/* 2nd btn */}
          <Button
            onClick={() => handleFavorite()}
            lavel={<MdBookmarkAdd size={20} />}
          ></Button>
        </div>
      </div>
    </div>
  );
};

export default PhoneDetails;
