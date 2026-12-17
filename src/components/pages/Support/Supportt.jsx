import React, { useState } from "react";
import "./support.scss";
import { FormattedMessage } from "react-intl";
import { GiHamburger, GiFullPizza, GiChickenOven, GiStairsCake } from "react-icons/gi";
import { LuSandwich } from "react-icons/lu";



const Supportt = () => {
  const [email, setEmail] = useState("");

  return (
    <div className="support-container">
      <div className="shadow-support"></div>
      <div className="wrapper">
        <div className="left-support">
          <h1 >
            <FormattedMessage
              id="support-text"
            />
          </h1>
          <span  data-aos="fade-left">
            <FormattedMessage
              id="support-text1"
            />
          </span>
          <div data-aos="fade-right" className="email-container">
          <FormattedMessage id="enter-your-email1">
          {(msg) => (
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={msg}
            />
          )}
        </FormattedMessage>
          </div>
          <div className="boxes-support">
            <h2>
              <FormattedMessage
                id="support-text2"
              />
            </h2>
            <div className="menu">
              <div data-aos="flip-down" className="box-support">
                <GiHamburger />
                <p>
                  <FormattedMessage
                    id="menu-text2"
                  />
                </p>
              </div>
              <div data-aos="flip-down" className="box-support">
                <LuSandwich />
                <p>
                  <FormattedMessage
                    id="menu-text3"
                  />
                </p>
              </div>
              <div data-aos="flip-down" className="box-support">
              <GiFullPizza />
                <p>
                  <FormattedMessage
                    id="menu-text4"
                  />
                </p>
              </div>
              <div data-aos="flip-down" className="box-support">
              <GiChickenOven />
                <p>
                  <FormattedMessage
                    id="menu-text5"
                  />
                </p>
              </div>
              <div data-aos="flip-down" className="box-support">
              <GiStairsCake />
                <p>
                  <FormattedMessage
                    id="menu-text6"
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="right-support">
          <div className="image-support1"></div>
          <div data-aos="fade-left" className="image-support2"></div>
        </div>
      </div>
    </div>
  );
};

export default Supportt;
