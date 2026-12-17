import React from "react";
import "./chosen.scss";
import { FormattedMessage } from "react-intl";
import useFetchChosen from "../../shared/Chosen/ChosenFetch";
import Carousel from "react-elastic-carousel";
import { FaStar } from "react-icons/fa6";

const Chosen = () => {
  const chosenData = useFetchChosen();

  return (
    <div className="chosen-container">
      <div className="chosen-text">
        <p data-aos="fade-left">
          <FormattedMessage id="chosen-text1" />
        </p>
        <h3 data-aos="fade-right">
          <FormattedMessage id="chosen-text2" />
        </h3>
        <span data-aos="fade-left">
          <FormattedMessage id="chosen-text3" />
        </span>
      </div>
      <Carousel>
        {Array.isArray(chosenData) &&
          chosenData.map((group, index) => (
            <div key={index} className={group.cls}>
              <div
                className="card-menu"
              >
                {group.items.map((item, idx) => (
                  <div key={idx}  className="menu-item"> 
                    <div className="top-chosen">
                      <img src={item.img} className="image1" alt={item.title} />
                    </div>
                    <div className="bottom-chosen">
                      <div className="line-text">
                        <h2>{item.title}</h2>
                        <h4>{item.price}</h4>
                      </div>
                      <p>{item.served}</p>
                      <span>{item.choice}</span>
                      <div className="line-bottom">
                        <div className="stars">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                        <div className="right-button">
                          <button className="btnn">{item.button}</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
      </Carousel>
    </div>
  );
};

export default Chosen;
