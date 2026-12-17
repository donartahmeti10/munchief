import React, { useState, useEffect } from "react";
import "./navbar.scss";
import { Link } from "react-router-dom";
import { BiSearch } from "react-icons/bi";
import { TfiShoppingCart } from "react-icons/tfi";
import { AiOutlineMenu } from "react-icons/ai";
import { IoMdHeartEmpty } from "react-icons/io";
import MobileNav from "./Mobilenav";
import { FormattedMessage } from "react-intl";
import Shop from "./Shop";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = window.pageYOffset;
      setIsScrolled(scrollHeight > 25 ? true : false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={isScrolled ? "nav-scroll" : ""}>
      <div className="box">
        <div className="nav-logo"></div>
        <div className="nav-logo1"></div>
        <Link to='/' className="munchief">
          <FormattedMessage id="nav-text1" defaultMessage="Munchief" />
        </Link>
      </div>

      <div className="nav-links">
        <div className="nav-link">
          <Link to="/" className="nav2-link">
            <FormattedMessage id="nav-text2" />
          </Link>
        </div>
        <div className="nav-link">
          <Link to="/restaurant" className="nav2-link">
            <FormattedMessage id="nav-text3" />
          </Link>
        </div>
        <div className="nav-link">
          <Link to="/about" className="nav2-link">
            <FormattedMessage id="nav-text4" />
          </Link>
        </div>
        <div className="nav-link">
          <Link to="/support" className="nav2-link">
            <FormattedMessage id="nav-text5" />
          </Link>
        </div>
      </div>

      <div className="nav-right">
        <div className="nav-icoon">
        <Link to='/address' className="search"><BiSearch /></Link>
          <IoMdHeartEmpty />
          <div className="shoping-cart">  
          <TfiShoppingCart />
          <Shop />
          </div>
        </div>
        <Link to="/login" className="first-button">
          <FormattedMessage id="login" />
        </Link>
        <Link to="/signup" className="button ">
          <FormattedMessage id="signup" />
        </Link>
      </div>
      {showSidebar ? (
        <MobileNav closeSidebar={() => setShowSidebar(false)} />
      ) : null}
      <button className="menu-button" onClick={() => setShowSidebar(true)}>
        <AiOutlineMenu />
      </button>
    </nav>
  );
};

export default Navbar;
