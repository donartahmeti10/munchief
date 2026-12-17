import React from "react";
import "./nearby.scss";
import { FormattedMessage } from "react-intl";
import { GiSteak } from "react-icons/gi";
import { IoFastFood } from "react-icons/io5";
import { GiCakeSlice } from "react-icons/gi";
import { ImGlass } from "react-icons/im";

const Nearby = () => {
  return (
    <div className="nearby">
      <div className="wrapper-nearby">
        <div data-aos="fade-right"className="text">
          <small>178</small>
          <h5>
            <FormattedMessage
              id="nearby-text1"
            />
          </h5>
        </div>
        <div className="boxes-nearby">
          <div data-aos="flip-up" className="box-nearby">
            <div className="icon-container">
              <GiSteak />
            </div>
            <p>
              <FormattedMessage id="nearby-text2" />
            </p>
            <span>(570)</span>
          </div>
          <div data-aos="flip-up" className="box-nearby">
            <div className="icon-container">
              <IoFastFood />
            </div>
            <p>
              <FormattedMessage id="rest-text2" />
            </p>
            <span>(844)</span>
          </div>
          <div data-aos="flip-up" className="box-nearby">
            <div className="icon-container">
              <GiCakeSlice />
            </div>
            <p>
              <FormattedMessage id="rest-text5" />
            </p>
            <span>(463)</span>
          </div>
          <div data-aos="flip-up" className="box-nearby">
            <div className="icon-container">
              <ImGlass />
            </div>
            <p>
              <FormattedMessage id="rest-text3" />
            </p>
            <span>(231)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nearby;
