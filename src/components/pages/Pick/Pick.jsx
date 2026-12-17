import React from "react";
import "./pick.scss";
import { FormattedMessage } from "react-intl";
import { IoRestaurant } from "react-icons/io5";
import { FaPhone } from "react-icons/fa6";
import { MdShutterSpeed } from "react-icons/md";

export const Pick = () => {
  return (
    <div className="pick-container">
      <div className="img-pick1"></div>
      <div className="img-pick2"></div>
      <div
        data-aos="fade-left"
        data-aos-duration="4000"
        className="img-pick3"
      ></div>
      <div
        data-aos="fade-up"
        data-aos-duration="4000"
        className="img-pick4"
      ></div>
      <div
        data-aos="fade-down"
        data-aos-duration="4000"
        className="img-pick5"
      ></div>
      <div className="img-pick6"></div>
      <div
        data-aos="fade-right"
        data-aos-duration="4000"
        className="img-pick7"
      ></div>
      <div
        data-aos="fade-right"
        data-aos-duration="4000"
        className="img-pick8"
      ></div>
      <div className="boxes">
        <div className="box1">
          <div className="image-container-pick">
            <IoRestaurant />
          </div>
          <h5>
            <FormattedMessage id="pick-text" />
          </h5>
          <small>
            <FormattedMessage id="pick-text1" />
          </small>
        </div>
        <div className="box1">
          <div className="image-container-pick">
            <FaPhone />
          </div>
          <h5>
            <FormattedMessage id="pick-text2" />
          </h5>
          <small>
            <FormattedMessage id="pick-text3" />
          </small>
        </div>
        <div className="box1">
          <div className="image-container-pick">
            <MdShutterSpeed />
          </div>
          <h5>
            <FormattedMessage id="pick-text4" />
          </h5>
          <small>
            <FormattedMessage id="pick-text5" />
          </small>
        </div>
      </div>
    </div>
  );
};
