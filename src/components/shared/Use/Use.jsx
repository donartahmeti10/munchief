import React from "react";
import "./use.scss";
import { FormattedMessage } from "react-intl";
import { FaApple, FaGooglePlay } from "react-icons/fa";

const Use = () => {
  return (
    <div className="use-container">
      <div className="shadow"></div>
      <div className="wrapper">
        <div className="left-use">
          <div className="phone1"></div>
          <div data-aos="fade-right" className="phone2"></div>
        </div>
        <div className="right-use">
          <h1 data-aos="fade-down">
            <FormattedMessage
              id="use-text1"
            />
          </h1>
          <p>
            <FormattedMessage
              id="use-text2"
            />
          </p>
          <div className="get">
            <div data-aos="fade-up-right" className="apple">
              <FaApple />
              <div className="text-get">
                <small>
                  <FormattedMessage id="find-text3" />
                </small>
                <span>App Store</span>
              </div>
            </div>
            <div data-aos="fade-up-left" className="samsung">
              <FaGooglePlay />
              <div className="text-get">
                <small>
                  <FormattedMessage id="find-text5" />
                </small>
                <span>Google Play</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Use;
