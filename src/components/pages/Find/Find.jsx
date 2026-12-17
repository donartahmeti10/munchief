import React from "react";
import "./find.scss";
import { FormattedMessage } from "react-intl";
import { MdStarRate } from "react-icons/md";
import { FaDollarSign } from "react-icons/fa";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { GoClock } from "react-icons/go";
import { FiTruck } from "react-icons/fi";

const Find = () => {
  return (
    <div className="container">
      <div className="row">
        <div className="left-find">
          <div data-aos="fade-right" className="find"></div>
          <div  className="text-find">
            <h1>
              <FormattedMessage id="find-text1" />
            </h1>
            <p>
              <FormattedMessage id="find-text2" />
            </p>
          </div>
          <div data-aos="fade-left" className="boxes">
            <div className="icon">
              <div className="munchief"></div>
            </div>
            <div className="apple-top">
              <FaApple />
              <div className="text-top">
                <small>
                  <FormattedMessage
                    id="find-text3"
                    defaultMessage="Download on the"
                  />
                </small>
                <p>App Store</p>
              </div>
            </div>
            <div className="samsung-top">
              <FaGooglePlay />
              <div className="text-top">
                <small>
                  <FormattedMessage id="find-text5" />
                </small>
                <p>Google Play</p>
              </div>
            </div>
          </div>
        </div>

        <div className="right-side">
          <div data-aos="flip-right" className="image1"></div>
          <div className="arrow"></div>
          <div className="right-container">
            <div  className="image2-container">
              <div data-aos="zoom-in-right" className="image2"></div>
            </div>

            <div data-aos="zoom-in-left" className="box box1">
              <div className="icon-container">
                <div className="img1"></div>
              </div>
              <div  className="right-pizza">
                <div className="flex-item">
                  <span>
                    <FormattedMessage
                      id="find-text6"
                    />
                  </span>
                  <div className="flex-icons">
                    <MdStarRate />
                    <MdStarRate />
                    <MdStarRate />
                    <MdStarRate />
                    <MdStarRate />
                  </div>
                </div>
                <div className="price">
                  <FaDollarSign />
                  <small>6.49</small>
                </div>
              </div>
            </div>
            <div className="clock">
              <GoClock />
            </div>
            <div className="truck">
              <FiTruck />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Find;
