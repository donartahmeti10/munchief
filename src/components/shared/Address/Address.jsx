import React, { useState } from "react";
import "./address.scss";
import { FormattedMessage } from "react-intl";
import { TfiEmail } from "react-icons/tfi";
import { MdPerson } from "react-icons/md";
import { MdLocalPhone } from "react-icons/md";
import { MdOutlinePlace } from "react-icons/md";
import { CiGlobe } from "react-icons/ci";
import { FaTrash } from "react-icons/fa";

const Address = () => {
  const [name, setName] = useState("");
  const [last, setLast] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [name3, setName3] = useState("");
  const [name4, setName4] = useState("");
  const [name5, setName5] = useState("");
  const [name6, setName6] = useState("");

  return (
    <div className="address-container">
      <div className="address">
        <div className="left-address">
          <div className="shadow"></div>
          <div className="does">
            <h1>
              <FormattedMessage id="address-text1" />
            </h1>
            <div className="line-first">
              <div className="top">
                <div className="correct">
                  <h3 data-aos="fade-down">
                    <FormattedMessage id="signup-text3" />
                  </h3>
                  <div data-aos="fade-right" className="email-container">
                    <span>
                      <MdPerson />
                    </span>
                    <FormattedMessage id="enter-your-name1">
                      {(msg) => (
                        <input
                          type="name"
                          id="name"
                          name="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={msg}
                        />
                      )}
                    </FormattedMessage>
                  </div>
                </div>
                <div className="correct">
                  <h3>
                    <FormattedMessage id="signup-text4" />
                  </h3>
                  <div data-aos="fade-right" className="email-container">
                    <span>
                      <MdPerson />
                    </span>
                    <FormattedMessage id="enter-your-lastname2">
                      {(msg) => (
                        <input
                          type="name"
                          id="name"
                          name="name"
                          value={last}
                          onChange={(e) => setLast(e.target.value)}
                          placeholder={msg}
                        />
                      )}
                    </FormattedMessage>
                  </div>
                </div>
              </div>

              <div className="top">
                <div className="correct">
                  <h3>
                    <FormattedMessage id="email" />
                  </h3>
                  <div data-aos="fade-right" className="email-container">
                    <span>
                      <TfiEmail />
                    </span>
                    <FormattedMessage id="enter-your-emaill">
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
                </div>
                <div className="correct">
                  <h3>
                    <FormattedMessage id="phone-text" />
                  </h3>
                  <div data-aos="fade-right" className="email-container">
                    <span>
                      <MdLocalPhone />
                    </span>
                    <FormattedMessage id="enter-your-number">
                      {(msg) => (
                        <input
                          type="number"
                          id="number"
                          name="number"
                          value={number}
                          onChange={(e) => setNumber(e.target.value)}
                          placeholder={msg}
                        />
                      )}
                    </FormattedMessage>
                  </div>
                </div>
              </div>
            </div>

            <div className="second-line">
              <div className="line-boxes">
                <div className="correct1">
                  <h3>
                    <FormattedMessage id="street-text1" />
                  </h3>
                  <div data-aos="fade-right" className="email-container">
                    <span>
                      <MdOutlinePlace />
                    </span>
                    <FormattedMessage id="enter-your-name3">
                      {(msg) => (
                        <input
                          type="name"
                          id="name"
                          name="name"
                          value={name1}
                          onChange={(e) => setName1(e.target.value)}
                          placeholder={msg}
                        />
                      )}
                    </FormattedMessage>
                  </div>
                </div>
                <div className="correct1">
                  <h3>
                    <FormattedMessage id="street-text2" />
                  </h3>
                  <div data-aos="fade-right" className="email-container">
                    <span>
                      <MdOutlinePlace />
                    </span>
                    <FormattedMessage id="enter-your-name8">
                      {(msg) => (
                        <input
                          type="name"
                          id="name"
                          name="name"
                          value={name2}
                          onChange={(e) => setName2(e.target.value)}
                          placeholder={msg}
                        />
                      )}
                    </FormattedMessage>
                  </div>
                </div>
                <div className="correct1">
                  <h3>
                    <FormattedMessage id="street-text3" />
                  </h3>
                  <div data-aos="fade-right" className="email-container">
                    <span>
                      <MdOutlinePlace />
                    </span>
                    <FormattedMessage id="enter-your-name4">
                      {(msg) => (
                        <input
                          type="name"
                          id="name"
                          name="name"
                          value={name3}
                          onChange={(e) => setName3(e.target.value)}
                          placeholder={msg}
                        />
                      )}
                    </FormattedMessage>
                  </div>
                </div>
              </div>
              <div className="line-boxes">
                <div className="correct1">
                  <h3>
                    <FormattedMessage id="street-text4" />
                  </h3>
                  <div data-aos="fade-right" className="email-container">
                    <span>
                      <CiGlobe />
                    </span>
                    <FormattedMessage id="enter-your-name5">
                      {(msg) => (
                        <input
                          type="name"
                          id="name"
                          name="name"
                          value={name4}
                          onChange={(e) => setName4(e.target.value)}
                          placeholder={msg}
                        />
                      )}
                    </FormattedMessage>
                  </div>
                </div>
                <div className="correct1">
                  <h3>
                    <FormattedMessage id="street-text5" />
                  </h3>
                  <div data-aos="fade-right" className="email-container">
                    <span>
                      <CiGlobe />
                    </span>
                    <FormattedMessage id="enter-your-name6">
                      {(msg) => (
                        <input
                          type="name"
                          id="name"
                          name="name"
                          value={name5}
                          onChange={(e) => setName5(e.target.value)}
                          placeholder={msg}
                        />
                      )}
                    </FormattedMessage>
                  </div>
                </div>
                <div className="correct1">
                  <h3>
                    <FormattedMessage id="street-text6" />
                  </h3>
                  <div data-aos="fade-right" className="email-container">
                    <span>
                      <MdOutlinePlace />
                    </span>
                    <FormattedMessage id="enter-your-name7">
                      {(msg) => (
                        <input
                          type="name"
                          id="name"
                          name="name"
                          value={name6}
                          onChange={(e) => setName6(e.target.value)}
                          placeholder={msg}
                        />
                      )}
                    </FormattedMessage>
                  </div>
                </div>
              </div>
            </div>
            <div className="buttons">
              <p>
                <FormattedMessage id="home" />
              </p>
              <p className="middle-text">
                <FormattedMessage id="work" />
              </p>
              <p>
                <FormattedMessage id="others" />
              </p>
            </div>
            <button className="btn">
              <FormattedMessage id="continue" />
            </button>
          </div>
        </div>
        <div className="right-address">
          <h2>
            <FormattedMessage id="order1" />
          </h2>
          <h4>
            <FormattedMessage id="order2" />
          </h4>
          <div className="price">
            <div className="top-shop">
              <div className="left-textt">
              <small>1.</small>
              <p>
                <FormattedMessage id="shop-text1" />
              </p>
              </div>
              <span>
                $4.50
                <FaTrash />
              </span>
            </div>
            <h5>
              <FormattedMessage id="shop-text2" />
            </h5>
          </div>
          <div className="price">
            <div className="top-shop">
            <div className="left-textt">
              <small>2.</small>
              <p>
                <FormattedMessage
                  id="shop-text3"
                />
              </p>
              </div>
              <span>
                $4.00
                <FaTrash />
              </span>
            </div>
            <h5>
              <FormattedMessage id="shop-text4"/>
            </h5>
          </div>
          <div className="subtotal">
            <div className="price1">
              <span>
                <FormattedMessage id="subtotal-text1" />
              </span>
              <small>$9.50</small>
            </div>
            <div className="price1">
              <span className="green">
                <FormattedMessage id="subtotal-text2" />
              </span>
              <small className="green">$9.50</small>
            </div>
            <div className="price1">
              <span>
                <FormattedMessage id="subtotal-text3" />
              </span>
              <small>$9.50</small>
            </div>
            <div className="price1">
              <span>
                <FormattedMessage id="subtotal-text4" />
              </span>
              <small>$9.50</small>
            </div>
            <div className="price1">
              <span>
                <FormattedMessage id="subtotal-text5" />
              </span>
              <small>$9.50</small>
            </div>
          </div>
          <div className="delivery">
            <div className="left-delivery">
              <div className="img"></div>
            </div>
            <div className="right-delivery">
              <p>
                <FormattedMessage id="shop-text6" />
              </p>
              <p className="cl">
                <FormattedMessage id="shop-text7" />
              </p>
            </div>
          </div>
          <div className="image-container">
            <div data-aos="fade-left" className="img"></div>
          </div>
          <div className="total">
            <div className="total-price">
              <p>
                <FormattedMessage id="total-text1" />
              </p>
              <small>$19.26</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Address;
