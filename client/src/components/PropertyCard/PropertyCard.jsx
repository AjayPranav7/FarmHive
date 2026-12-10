import React from "react";
import './PropertyCard.css'
import {truncate} from 'lodash'
import { useNavigate } from "react-router-dom";
import Heart from "../Heart/Heart";

const PropertyCard = ({card}) => {

  const navigate = useNavigate();
  return(
    <div className="flexColStart r-card"
    onClick={()=>navigate(`../properties/${card.id}`)}
    >
      <Heart id={card?.id} />
      <img
        src={card.image}
        alt="home"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "/r1.png";
        }}
      />
          
        <span className="secondaryText r-price">
        <span style={{fontSize: "15px"}}>{card.landsize/100 }</span>
        <span style={{ color: "orange" }}> Acres</span>
          
        </span>
        <span className="primaryText">{truncate(card.title, {length: 15})}</span>
        <span className="secondaryText">{truncate(card.description, {length:80})}</span>
    </div>
  );
};

export default PropertyCard;