import React, { useState } from "react";
import "./mobile.scss";
import { FormattedMessage } from "react-intl";
import { AiOutlineArrowRight } from "react-icons/ai";
import { FaApple } from "react-icons/fa";
import { RiGooglePlayFill } from "react-icons/ri";
import { FaStar } from "react-icons/fa6";
import { HiMenuAlt1 } from "react-icons/hi";
import { IoIosMenu } from "react-icons/io";
import { IoMdHome } from "react-icons/io";
import { BiNews } from "react-icons/bi";
import { IoIosSearch } from "react-icons/io";
import { RxPerson } from "react-icons/rx";

const Mobile = () => {
  const [email2, setEmail2] = useState("");

  return (
    <div className="mobile-container">
      <div className="img1"></div>
      <div className="image1-mob"></div>
      <div className="shadow-mobilee"></div>

      <div className="wrapper">
        <div className="left-mobile">
          {/* <div className="img1-mb"></div> */}
          <div data-aos="fade-right" className="phone">
            <div className="top-phone">
              <HiMenuAlt1 />
              <div className="image-phone">
                <div
                  data-aos="fade-down"
                  data-aos-easing="linear"
                  data-aos-duration="1500"
                  className="img-phone"
                ></div>
              </div>
            </div>

            <h3>
              <FormattedMessage id="text-phone1" />
            </h3>

            <div className="middle-phone">
              <div data-aos="fade-left" className="email-container">
                <input
                  type="email"
                  id="email2"
                  name="email2"
                  value={email2}
                  onChange={(e) => setEmail2(e.target.value)}
                  placeholder="Search Food..."
                />
              </div>
              <div className="search-food">
                <IoIosMenu />
              </div>
            </div>

            <div className="boxes-phone">
              <div className="box-phone-left">
                <div className="icon-phone1"></div>
                <p>
                  <FormattedMessage id="text-phone2" />
                </p>
              </div>
              <div className="box-phone-left">
                <div className="icon-phone2"></div>
                <p>
                  <FormattedMessage id="text-phone3" />
                </p>
              </div>
              <div className="box-phone-left">
                <div className="icon-phone3"></div>
                <p>
                  <FormattedMessage id="text-phone4" />
                </p>
              </div>
            </div>

            <div className="big-boxes">
              <div className="big-box1">
                <div
                  data-aos="flip-left"
                  data-aos-easing="ease-out-cubic"
                  data-aos-duration="4000"
                  className="hamburger"
                ></div>
                <h4>
                  <FormattedMessage id="text-phone5" />
                </h4>
                <small>
                  <FormattedMessage id="text-phone6" />
                </small>
              </div>
              <div className="big-box1">
                <div
                  data-aos="flip-right"
                  data-aos-easing="ease-out-cubic"
                  data-aos-duration="4000"
                  className="pizza"
                ></div>
                <h4>
                  <FormattedMessage id="text-phone7" />
                </h4>
                <small>
                  <FormattedMessage id="text-phone8" />
                </small>
              </div>
            </div>

            <div className="last-row">
              <IoMdHome />
              <BiNews />
              <IoIosSearch />
              <RxPerson />
            </div>
          </div>
        </div>

        <div className="middle-mobile">
          <h3 data-aos="fade-down">
            <FormattedMessage id="mobile-text" />
          </h3>
          <div className="middle-container">
            <div data-aos="flip-up" className="image-mobile"></div>
            <div data-aos="flip-up" className="image-mobile1"></div>
            <div data-aos="flip-up" className="image-mobile2"></div>
            <div data-aos="flip-up" className="image-mobile3"></div>
            <div className="image-mobile4">
              <AiOutlineArrowRight />
            </div>
          </div>
          <div data-aos="fade-up" className="apps">
            <div className="box-app">
              <FaApple />
              <div className="text">
                <p>
                  <FormattedMessage id="find-text3" />
                </p>
                <small>App Store</small>
              </div>
            </div>
            <div className="box-app">
              <RiGooglePlayFill />
              <div className="text">
                <p>
                  <FormattedMessage id="find-text3" />
                </p>
                <small>App Store</small>
              </div>
            </div>
          </div>
        </div>

        <div className="right-mobile">
          <div className="shadow-mobile"></div>
          <div className="pizza-images"></div>
          <div className="google-play">
            <div data-aos="fade-up" className="icon-mobile"></div>
            <div className="stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <small>5.0</small>
          </div>
          <div className="app-store">
            <div data-aos="fade-up" className="icon-mobile1"></div>
            <div className="stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <small>5.0</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mobile;
