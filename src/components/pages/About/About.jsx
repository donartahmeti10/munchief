import React from "react";
import "./about.scss";
import { FormattedMessage } from "react-intl";
import { TiTick } from "react-icons/ti";
import { FaHeart } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";

const About = () => {
  return (
    <div className="about-container">
      <div className="wrapper-about">
        <div className="shadow-about"></div>
        <div  className="left-about">
          <div className="circle-image"></div>
          <div data-aos="fade-right" className="text-left-about">
            <h3>
              <FormattedMessage id="about-text1" />
            </h3>
            <div className="top-about">
              <h1>
                <FormattedMessage id="about-text2" />
              </h1>
              <div className="tick">
                <TiTick />
              </div>
            </div>
            <div className="buttons-about">
              <button className="button">
                <FaHeart />
                <FormattedMessage id="add" />
              </button>
              <button className="btn1">
                <FormattedMessage id="contact" />
              </button>
            </div>
            <div className="review-about">
              <div className="star-about">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <div className="text-star">
                <p>
                  <FormattedMessage id="review1" />
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="right-about">
          <h2><FormattedMessage id="fast-food"/></h2>
        </div>
      </div>
      <div data-aos="fade-up" className="line-about">
        <p>
          <FormattedMessage id="menu" />
        </p>
        <p>
          <FormattedMessage id="reviewss"/>
        </p>
        <p>
          <FormattedMessage id="about" />
        </p>
        <p>
          <FormattedMessage id="photos" />
        </p>
      </div>
    </div>
  );
};

export default About;
