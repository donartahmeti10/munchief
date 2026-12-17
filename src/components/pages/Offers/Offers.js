import React, { useState } from "react";
import "./offers.scss";
import { FormattedMessage } from "react-intl";
import useFetchOffers from "../../shared/OffersFetch/OffersFetch";
import { IoSearchSharp } from "react-icons/io5";
import { MdOutlineSubdirectoryArrowLeft } from "react-icons/md";

const Offers = () => {
  const [email, setEmail] = useState("");
  const offersData = useFetchOffers();


  return (
    <div className="offers">
      <h1 data-aos="fade-up">
        <FormattedMessage id="offers-text1" />
      </h1>
      <div className="wrapper">

      {offersData.map((props) => (
        <div className="menu-item" data-aos="flip-up" data-aos-duration="2000">
        <img src={props.img} alt={props.title} className="image1" />
        <div className="offers-detail">
          <div className="shadow" />
          <h4>{props.title}</h4>
          <p>{props.fish}</p>
          <p>{props.wropper}</p>
          <p>{props.fries}</p>
          <p>{props.crips}</p>
        </div>
        </div>
        ))}
      </div>

      <div data-aos="fade-right" className="email-container">
      <span>
          <IoSearchSharp />
          </span>
        <FormattedMessage id="enter-your-email2">
          {(msg) => (
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={msg}
            />
          )}
        </FormattedMessage>
        <small>
          <MdOutlineSubdirectoryArrowLeft />
          </small>
      </div>
      
    </div>
  );
};

export default Offers;
