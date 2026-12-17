import React from "react";
import "./footer.scss";
import { IoPhonePortraitOutline } from "react-icons/io5";
import { CiMail } from "react-icons/ci";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { FormattedMessage } from "react-intl";
import { DataFooter } from "./data";
import { Link } from "react-router-dom";
import SelectLanguange from "../SelectLanguage/SelectLanguage";

const Footer = (props) => {
  return (
    <footer>
      <div className="middle-footer">
        <div className="left-side">
          <div className="box1">
            <div className="nav-logo3"></div>
            <div className="nav-logo4"></div>
            <Link className="munchief">
              <FormattedMessage id="nav-text1" defaultMessage="Munchief" />
            </Link>
          </div>
          <div className="phone">
            <IoPhonePortraitOutline />
            <p>+383 44 222 222</p>
          </div>
          <div className="mail">
            <CiMail />
            <p>info@munchief.com</p>
          </div>
          <div className="get">
            <div className="apple">
              <FaApple />
              <div className="text-get">
                <small>
                  <FormattedMessage id="find-text3" />
                </small>
                <span>App Store</span>
              </div>
            </div>
            <div className="samsung">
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
        <div className="right-side">
          {DataFooter.map((props) => {
            return (
              <div className="links" key={props.id}>
                <h6>{props.title}</h6>
                <ul>
                  {props.links.map((li) => {
                    return <Link to={li.to}>{li.link}</Link>;
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
      <div className="bottom-footer">
        <div className="left-bottom">
          <small>
            <FormattedMessage
              id="footer5"
            />
          </small>
        </div>
        <div className="right-bottom">
          <div className="gap-text">
            <p>
              <FormattedMessage id="footer6" />
            </p>
            <p>
              <FormattedMessage id="footer7"/>
            </p>
            <p>
              <FormattedMessage id="footer8" />
            </p>
          </div>
          <div className="middle-row">
            <SelectLanguange
              setLanguage={props.setLanguage}
              language={props.language}
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
