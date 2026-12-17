import React, { useState } from "react";
import "./login.scss";
import { FormattedMessage } from "react-intl";
import { Link } from "react-router-dom";
import { TfiEmail } from "react-icons/tfi";
import { VscUnlock } from "react-icons/vsc";
import { AiFillEyeInvisible, AiFillEye } from "react-icons/ai";

const Login = () => {
  const [viewPassword, setViewPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  return (
    <div className="login-container">
      <div className="img1"></div>
      <div className="img2"></div>
      <div className="img3"></div>
      <div className="img4"></div>
      <div className="img5"></div>
      <div className="img6"></div>
      <div className="img7"></div>
      <div className="img8"></div>
      <div className="img9"></div>
      <div className="img10"></div>
      <div className="img11"></div>
      <div className="img12"></div>
      <div className="login-side">
        <div className="top-login">
          <h2 data-aos="fade-up">
            <FormattedMessage id="login-text2" />
          </h2>
          <div className="iteeem">
            <p>
              <FormattedMessage
                id="login-text3"
              />
            </p>
          </div>
        </div>
        <div className="middle-login">
          <h3>
            <FormattedMessage id="login-text4" />
          </h3>
          <div data-aos="fade-right" className="email-container">
            <span>
              <TfiEmail />
            </span>
            <FormattedMessage id="enter-email1">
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
          <h3>
            <FormattedMessage id="login-text5" />
          </h3>
          <div data-aos="fade-left" className="email-container">
            <span>
            <VscUnlock />
            </span>
            <FormattedMessage id="enter-password">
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
            <small onClick={() => setViewPassword(!viewPassword)}>
              {viewPassword ? <AiFillEye /> : <AiFillEyeInvisible />}
            </small>
          </div>
          <div className="check">
            <input type="checkbox" />
            <p>
              <FormattedMessage id="remeber"/>
            </p>
          </div>
          <button className="btn">
            <FormattedMessage id="login" />
          </button>
          <div className="up">
            <span>
              <FormattedMessage
                id="up"
              />
            </span>
            <Link to="/signup">
              <p data-aos="fade-down">
                <FormattedMessage id="signup" defaultMessage="Sign Up" />
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
