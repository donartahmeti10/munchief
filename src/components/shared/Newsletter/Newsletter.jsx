import React, { useState } from "react";
import "./newsletter.scss";
import { FormattedMessage } from "react-intl";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  return (
    <div className="newsletter-container">
      <div className="shadow-newsletter"> </div>
      <h1>
        <FormattedMessage id="newsletter-text1" />
      </h1>
      <div data-aos="fade-left" className="email-container">
      <FormattedMessage id="enter-your-email">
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
        <button className="button">
          <FormattedMessage id="subscribe" />
        </button>
      </div>
    </div>
  );
};

export default Newsletter;
