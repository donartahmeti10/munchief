import React from "react";
import "./register.scss";
import { FormattedMessage } from "react-intl";

const Register = () => {
  return (
    <div className="register-container">
      <div className="left-register">
        <h2 data-aos="fade-right">
          <FormattedMessage
            id="register-text"
          />
        </h2>
        <span data-aos="fade-left">
          <FormattedMessage
            id="register-text1"
          />
        </span>
        <div className="items1">
        <div className="item1">
          <div data-aos="flip-left" className="icon1"></div>
          <p>
            <FormattedMessage
              id="register-text2"
            />
          </p>
        </div>
        <div className="item1">
          <div data-aos="flip-left" className="icon2"></div>
          <p>
            <FormattedMessage
              id="register-text3"
            />
          </p>
        </div>
        <div className="item1">
          <div data-aos="flip-left" className="icon3"></div>
          <p>
            <FormattedMessage
              id="register-text4"
            />
          </p>
        </div>
        </div>
        <div className="buttons">
          <button className="button">
            <FormattedMessage id="get"/>
          </button>
          <button className="btn1">
            {" "}
            <FormattedMessage id="learn"/>
          </button>
        </div>
      </div>
      <div className="right-registerr">
        <div className="register-img1"></div>
        <div className="register-img2"></div>
        <div data-aos="fade-left" data-aos-duration="900" className="register-img3"></div>
        <div data-aos="fade-left" data-aos-duration="3000" className="register-img4"></div>
      </div>
    </div>
  );
};

export default Register;
