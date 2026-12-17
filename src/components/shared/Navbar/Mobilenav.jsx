import React from "react";
import "./mobilenav.scss";
import { Link } from "react-router-dom";
import { CgClose } from "react-icons/cg";
import { FormattedMessage } from "react-intl";
import Shop from "./Shop";
import { BiSearch } from "react-icons/bi";
import { TfiShoppingCart } from "react-icons/tfi";
import { IoMdHeartEmpty } from "react-icons/io";



const Mobilenav = (props) => {


  return (
    <div className="mobile-nav">
      <div className="sidebar">
        <div className="logo-container">
          <div className="mobilenav">
            <Link to="/" className="sidebar-logo"></Link>
            <h1>Munchief</h1>
          </div>
          <button onClick={props.closeSidebar}>
            <CgClose />
          </button>
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to="/" className="link">
              <FormattedMessage id="nav-text2" />
            </Link>
          </div>
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to="/restaurant" className="link">
            <FormattedMessage id="nav-text3" />
            </Link>
          </div>
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to="/about" className="link">
            <FormattedMessage id="nav-text4"  />
            </Link>
          </div>
        </div>

        <div className="sidebar-link">
          <div className="inner-sidebar-link">
            <Link to="/support" className="link">
            <FormattedMessage id="nav-text5" />
            </Link>
          </div>
        </div>
        <div className="nav-icon1">
        <Link to='/address' className="search"><BiSearch /></Link>
          <IoMdHeartEmpty />
          <div className="shoping-cart">  
          <TfiShoppingCart />
          <Shop />
          </div>
        </div>
        <div className="nav-right-auth">
          <div className="buttons">
            <Link to="/login" className="first-button">
            <FormattedMessage id="login" />
            </Link>
          </div>
          <Link className="button">
          <FormattedMessage id="/signup" />
          </Link>
        </div>
      </div>
      <div className="backdrop" onClick={props.closeSidebar}></div>
    </div>
  );
};

export default Mobilenav;
