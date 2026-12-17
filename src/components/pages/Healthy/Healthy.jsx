import React from "react";
import "./healthy.scss";
import { FormattedMessage } from "react-intl";

const Healthy = () => {
  return (
    <div className="healthy-container">
      <div className="shadow"></div>
      <div className="wrapper">
      <div className="left-side">
        <div data-aos="fade-right" className="img1"></div>
        <div className="img2"></div>
      </div>
      <div  className="right-side">
        <div className="item">
        <small data-aos="fade-down">
          <FormattedMessage id="healthy-text" />
        </small>
        <h2>
          <FormattedMessage
            id="healthy-text2"
          />
        </h2>
        <p>
          <FormattedMessage
            id="healthy-text3"
          />
        </p>
        <span>
          <FormattedMessage
            id="healthy-text4"
          />
        </span>
        <div className="buttons">
            <button data-aos="fade-right" className="button"><FormattedMessage id="learn"/> </button>
            <button data-aos="fade-left" className="btn1"><FormattedMessage id="watch" /></button>
        </div>
        <div className="img3"></div>
      </div>
      </div>
      </div>
    </div>
  );
};

export default Healthy;
