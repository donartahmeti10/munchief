import React from "react";
import "./shop.scss";
import { FormattedMessage } from "react-intl";
import { FaTrash } from "react-icons/fa";

const Shop = () => {
  return (
    <div className="shop-container">
      <div className="shop">
        <div className="price">
          <div className="top-shop">
            <small>1.</small>
            <p>
              <FormattedMessage id="shop-text1" />
            </p>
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
            <small>2.</small>
            <p>
              <FormattedMessage id="shop-text3" />
            </p>
            <span>
              $4.00
              <FaTrash />
            </span>
          </div>
          <h5>
            <FormattedMessage id="shop-text4" />
          </h5>
        </div>
        <div className="subtotal">
          <p>
            <FormattedMessage id="shop-text5" />
          </p>
          <span>$9.50</span>
        </div>
        <div className="delivery">
          <div className="left-delivery">
            <div className="img"></div>
          </div>
          <div className="right-delivery">
            <p>
              <FormattedMessage
                id="shop-text6"
              />
            </p>
            <p className="cl">
              <FormattedMessage
                id="shop-text7"
              />
            </p>
          </div>
        </div>
        <div className="bottom">
          <button className="button">
            <FormattedMessage
              id="shop-text8"
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Shop;
