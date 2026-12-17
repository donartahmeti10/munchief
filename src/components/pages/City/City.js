import React, { useState } from "react";
import "./city.scss";
import { FormattedMessage } from "react-intl";
import useFetchCity from "../../shared/City/CityFetch";

const City = () => {
  const cityData = useFetchCity();
  const [email, setEmail] = useState("");

  return (
    <div className="city-container">
      <div className="city-text">
        <p>
          <FormattedMessage id="city-text1" />
        </p>
        <h3>
          <FormattedMessage
            id="city-text2"
          />
        </h3>
        <span>
          <FormattedMessage
            id="city-text3"
          />
        </span>
      </div>
      <div className="top-city">
        <div data-aos="fade-left" data-aos-duration="2000" className="email-container">
        <FormattedMessage id="enter-your-email1">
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
        </div>
      </div>
      {Array.isArray(cityData) &&
        cityData.map((group, index) => (
          <div key={index} className={group.cls}>
            <div className="card-menu">
              {group.items.map((item, idx) => (
                <div key={idx} className="menu-item"  data-aos="flip-down">
                  <img src={item.img} className="image1" alt={item.alt} />
                  <div className="shadow" />
                  <div className="middle-city">
                    <h2>{item.title}</h2>
                    <h4>{item.place}</h4>
                    <button className="btn1">{item.button}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      <button data-aos="fade-up" className="button">
        <FormattedMessage id="view" />
      </button>
    </div>
  );
};

export default City;
