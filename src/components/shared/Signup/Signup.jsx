import React, { useState } from "react";
import "./signup.scss";
import { FormattedMessage } from "react-intl";
import { Link } from "react-router-dom";
import { TfiEmail } from "react-icons/tfi";
import { FiLock } from "react-icons/fi";
import { FiUnlock } from "react-icons/fi";
import { GoPersonFill } from "react-icons/go";


const Signup = () => {
  const [viewPassword, setViewPassword] = useState(false);
  const [viewPassword1, setViewPassword1] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [last, setLast] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  return (
    <div className="signup-container">
      <div className="signup">
        <div className="left-signup">
          <div className="image1"></div>
          <div data-aos="fade-right" className="image2"></div>
          <div className="image3"></div>
        </div>
        <div className="right-signup">
          <div className="login-side">
            <div className="top-login">
              <h2>
                <FormattedMessage id="signup-text1" />
              </h2>
              <div className="iteeem">
                <p>
                  <FormattedMessage id="signup-text2" />
                </p>
              </div>
            </div>
            <div className="middle-login">
              <div className="line-first">
                <div className="top">
                  <h3>
                    <FormattedMessage id="signup-text3" />
                  </h3>
                  <div data-aos="fade-right" className="email-container">
                    <span>
                    <GoPersonFill />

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
                <div className="top">
                  <h3>
                    <FormattedMessage id="signup-text4" />
                  </h3>
                  <div data-aos="fade-right" className="email-container">
                    <span>
                    <GoPersonFill />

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
                <h3>
                  <FormattedMessage id="signup-text5" />
                </h3>
                <div data-aos="fade-right" className="email-container">
                  <span>
                    <TfiEmail />
                  </span>
                  <FormattedMessage id="enter-your-email3">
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
              <div className="line-first">
                <div className="top">
                  <h3>
                    <FormattedMessage id="signup-text6" />
                  </h3>
                  <div data-aos="fade-left" className="email-container">
                  <span onClick={() => setViewPassword(!viewPassword)}>
                      {viewPassword ? <FiUnlock />  : <FiLock />}
                    </span>
                    <FormattedMessage id="enter-your-password1">
                      {(msg) => (
                        <input
                          type={viewPassword ? "text" : "password"}
                          id="password"
                          name="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder={msg}
                        />
                      )}
                    </FormattedMessage>
                  </div>
                </div>
                <div className="top">
                  <h3>
                    <FormattedMessage id="signup-text7" />
                  </h3>
                  <div data-aos="fade-left" className="email-container">
                  <span onClick={() => setViewPassword1(!viewPassword1)}>
                      {viewPassword1 ? <FiUnlock />  : <FiLock />}
                    </span>
                    <FormattedMessage id="enter-your-password1">
                      {(msg) => (
                        <input
                          type={viewPassword1 ? "text" : "password"}
                          id="password"
                          name="password"
                          value={confirm}
                          onChange={(e) => setConfirm(e.target.value)}
                          placeholder={msg}
                        />
                      )}
                    </FormattedMessage>
                   
                  </div>
                </div>
              </div>
              <div className="check">
                <input type="checkbox" />
                <p>
                  <FormattedMessage id="remeber1" />
                </p>
              </div>
              <button className="btn">
                <FormattedMessage id="signup" />
              </button>
              <div className="up">
                <span>
                  <FormattedMessage id="up1" />
                </span>
                <Link to="/login">
                  <p>
                    <FormattedMessage id="login" />
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
