import React from "react";
import "./click.scss";
import { FormattedMessage } from "react-intl";

const Click = () => {
  return (
    <div className="click">
      <div className="shadow-click"></div>
      <div className="wrap">
        <div data-aos="fade-right" className="left-click">
          <div className="item">
            <small>
              <FormattedMessage id="click-text" />
            </small>
            <h1>
              <FormattedMessage
                id="click-text1"
              />
            </h1>
            <span>
              <FormattedMessage
                id="click-text2"
              />
            </span>
            <p>
              <FormattedMessage
                id="click-text3"
              />
            </p>
            <div className="flex-button">
              <button className="button">
                <FormattedMessage id="get" />
              </button>
              <button className="btn1">
                <FormattedMessage id="learn" />
              </button>
            </div>
          </div>
        </div>
        <div className="right-click">
          <div className="image-click1"></div>
          <div className="image-click2"></div>
        </div>
      </div>
    </div>
  );
};

export default Click;
