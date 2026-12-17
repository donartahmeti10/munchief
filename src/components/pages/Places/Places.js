import React from "react";
import "./places.scss";
import { FormattedMessage } from "react-intl";
import useFetchPlaces from "../../shared/PlacesFetch/PlacesFetch";
import Carousel from "react-elastic-carousel";
import { FaStar } from "react-icons/fa6";

const Places = () => {
  const placesData = useFetchPlaces();

  return (
    <div className="places-container">
      <div className="places-text">
        <p data-aos="fade-right">
          <FormattedMessage id="places-text1" />
        </p>
        <h3 data-aos="fade-left">
          <FormattedMessage
            id="places-text2"
          />
        </h3>
        <span data-aos="fade-right">
          <FormattedMessage
            id="places-text3"
          />
        </span>
      </div>
      <Carousel>
        {Array.isArray(placesData) &&
          placesData.map((group, index) => (
            <div key={index} className={group.cls}>
              <div className="card-menu">
                {group.items.map((item, idx) => (
                  <div key={idx} className="menu-item" data-aos="flip-left" data-aos-duration="1500">
                    <div className="top-chosen">
                      <img
                        src={item.img}
                        className="image1"
                        alt={item.alt}
                      />
                    </div>
                    <div className="bottom-places">
                      <h2>{item.title}</h2>
                      <p>{item.served}</p>
                      <span>{item.choice}</span>
                      <div className="line-bottom">
                        <div className="right-button">
                          <button className="button">{item.button}</button>
                        </div>
                        <div className="stars">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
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

export default Places;
