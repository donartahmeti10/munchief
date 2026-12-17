import React from "react";
import "./community.scss";
import { FormattedMessage } from "react-intl";
import { MdStarRate } from "react-icons/md";
import { FaDollarSign } from "react-icons/fa";
import { FiTruck } from "react-icons/fi";


const Community = () => {
  return (
    <div className="community-container">
      <div className="top-community">
        <div className="img-center">
        <div className="image1-community"></div>
        <div data-aos="fade-down" className="image2-community"></div>
        </div>
        <div className="box box1">
            <div className="icon-container">
              <div className="img1"></div>
            </div>
            <div className="right-pizza">
              <div className="flex-item">
                <span>
                  <FormattedMessage
                    id="find-text4"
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
        <div className="image-container">
          <div className="img1"></div>
          <div data-aos="fade-right" className="img2"></div>
        </div>
        <div className="image-container1">
          <div className="img1-pizza"></div>
          <div data-aos="fade-left" className="img2-pizza"></div>
        </div>
        <div className="truck">
            <FiTruck />
          </div>
      </div>
      <div className="bottom-community">
        <h1 data-aos="fade-down">
          <FormattedMessage
            id="community-text"
          />
        </h1>
        <p>
          <FormattedMessage
            id="community-text1"
          />
        </p>
        <span>
          <FormattedMessage
            id="community-text2"
          />
        </span>
        <div className="buttons">
          <button data-aos="fade-down-right" className="button">
            <FormattedMessage id="learn"/>
          </button>
          <button data-aos="fade-down-left" className="btn1">
            <FormattedMessage id="watch" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Community;
