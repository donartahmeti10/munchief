import React from "react";
import "./tier.scss";
import { FormattedMessage } from "react-intl";

const Tier = () => {
  return (
    <div className="tier-container">
      <div className="left-tier">
        <div data-aos="fade-right" className="tier-img1"></div>
        <div data-aos="fade-right" className="tier-img2"></div>
        <div className="tier-img3"></div>
        <div className="tier-img4"></div>
      </div>
      <div className="right-tier">
        <h2 data-aos="fade-right">
          <FormattedMessage
            id="tier-text"
          />
        </h2>
        <span data-aos="fade-left">
          <FormattedMessage
            id="tier-text1"
          />
        </span>
        <div className="items">
        <div className="item">
          <div data-aos="flip-right" className="icon1"></div>
          <p>
            <FormattedMessage
              id="tier-text2"
            />
          </p>
        </div>
        <div className="item">
          <div data-aos="flip-right" className="icon2"></div>
          <p>
            <FormattedMessage
              id="tier-text3"
            />
          </p>
        </div>
        <div className="item">
          <div data-aos="flip-right" className="icon3"></div>
          <p>
            <FormattedMessage
              id="tier-text4"
            />
          </p>
        </div>
        </div>
        <div className="buttons">
          <button className="btn">
            <FormattedMessage id="get"  />
          </button>
          <button className="btn1">
            {" "}
            <FormattedMessage id="learn" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tier;
