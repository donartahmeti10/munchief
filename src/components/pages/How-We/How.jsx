import React from "react";
import "./how.scss";
import { FormattedMessage } from "react-intl";

const How = () => {
  return (
    <div className="how-container">
      <h1 data-aos="fade-down">
        <FormattedMessage id="how-text"  />
      </h1>
      <div className="how">
        <div data-aos="flip-down" className="box-how1">
          <div className="image-container1">
            <div className="img-1"></div>
            <div className="shadow-how"></div>
          </div>
          <p>
            <FormattedMessage
              id="how-text1"
            />
          </p>
        </div>
        <div data-aos="flip-down" className="box-how1">
          <div className="image-container2">
            <div className="img-2"></div>
            <div className="shadow-how"></div>
          </div>
          <p>
            <FormattedMessage
              id="how-text2"
            />
          </p>
        </div>
        <div data-aos="flip-down" className="box-how1">
          <div className="image-container3">
            <div className="img-3"></div>
            <div className="shadow-how"></div>
          </div>
          <p>
            <FormattedMessage
              id="how-text3"
            />
          </p>
        </div>
        <div data-aos="flip-down" className="box-how1">
          <div className="image-container4">
            <div className="img-4"></div>
            <div className="shadow-how"></div>
          </div>
          <p>
            <FormattedMessage
              id="how-text4"
            />
          </p>
        </div>
      </div>
    </div>
  );
};

export default How;
