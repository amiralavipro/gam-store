import React, { useState } from "react";
import "./OffSale.css";
import CountdownTimer from "../CountDownTimer/CountDownTimer";

import jordan1Low from "../../assets/Images/OffProduct/Jordan1-Low.jpg";
import adidasAdiform from "../../assets/Images/OffProduct/Adidas-Adiform.jpg";
import BapeSta from "../../assets/Images/OffProduct/Bape-Sta.jpg";
import offWhite from "../../assets/Images/OffProduct/OffWhite-Sponge-Mid.jpg";
import OffSaleProductCard from "../OffSaleProductCard/OffSaleProductCard";

function OffSale() {
  const [offProduct] = useState([
    { id: 1, title: "Jordan 1", desc:"Low Black Toe", price: "3/500/000", off: "3/000/000", img: jordan1Low },
    { id: 2, title: "Bape", desc:"Sta Brick Red", price: "2/800/000", off: "2/200/000", img: BapeSta },
    { id: 3, title: "Off White", desc:"Sponge Mid", price: "3/200/000", off: "3/000/000", img: offWhite },
    { id: 4, title: "Adidas", desc:"Adiform", price: "4/000/000", off: "3/500/000", img: adidasAdiform },
  ]);

  const oneWeekLater = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  return (
    <div className="offsale-container">
      <div className="offsale-header">
        <p className="offsale-title">
          تخفیفات <span>OFF SALE</span>
        </p>
        <CountdownTimer targetDate={oneWeekLater} />
      </div>

      <div className="offsale-products">
        {offProduct.map((item) => (
          <div key={item.id} className="offsale-card">
            <OffSaleProductCard {...item} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default OffSale;
