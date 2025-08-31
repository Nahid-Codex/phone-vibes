import React, { useState } from "react";
import Hero from "../../Components/Hero/Hero";
import PhoneContainer from "../../Components/PhoneContainer/PhoneContainer";
import { useLoaderData } from "react-router";
import Phones from "../../Components/PhoneContainer/phones";

const Home = () => {
  const data = useLoaderData();
  const [phones, setPhones] = useState(data);
  const handelSearch = (e, text) => {
    e.preventDefault();
    if (text === "") return setPhones(data);
    const searchPhone = data.filter(
      (phone) =>
        phone.name.toLowerCase().split(" ").includes(text.toLowerCase()) ||
        phone.brand.toLowerCase().split(" ").includes(text.toLowerCase())
    );
    setPhones(searchPhone);
  };
  return (
    <div>
      <Hero handelSearch={handelSearch}></Hero>
      <PhoneContainer phones={phones}></PhoneContainer>
      {/* <Phones phones={phones}></Phones> */}
    </div>
  );
};

export default Home;
