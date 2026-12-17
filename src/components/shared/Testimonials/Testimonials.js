import React from "react";
import "./testimonials.scss";
import { FormattedMessage } from "react-intl";
import useFetchTestimonials from "./TestimonialsFetch";
import Carousel from "react-elastic-carousel";
import { FaStar } from "react-icons/fa6";

const Testimonials = () => {
  const testData = useFetchTestimonials();

  return (
    <div className="testimonials-container">
      <div className="testimonials-text">
        <p>
          <FormattedMessage id="testimonials-text1" />
        </p>
        <h3>
          <FormattedMessage
            id="testimonials-text2"          />
        </h3>
        <span>
          <FormattedMessage
            id="testimonials-text3"
          />
        </span>
      </div>
      <Carousel>
        {testData.map((group, index) => (
          <div key={index} className={group.cls}>
            <div className="card-menu">
              {group.items.map((item, idx) => (
                <div key={idx} className="menu-item" data-aos="zoom-in">
                  <div className="icon-flex">
                    <div className="ic">
                      <img src={item.icon} className="icon" alt="Icon" />
                    </div>
                    <div className="text">
                      <h2>{item.name}</h2>
                      <div className="place">
                        <small>{item.place}</small>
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
                  <div className="top-text">
                    <p>{item.comment}</p>
                  </div>
                  <div className="top-chosen">
                    <img src={item.img} className="image1" alt="Testimonial" />
                  </div>
                  <div className="bottom-places">
                    <div className="line-two">
                      <div className="line-icons">
                        <div className="icons">
                          <img
                            src={item.face}
                            className="icon1"
                            alt="Face Icon 1"
                          />
                          <img
                            src={item.face1}
                            className="icon2"
                            alt="Face Icon 2"
                          />
                          <div className="circle">{item.more}</div>
                        </div>
                        <div className="button-more">
                          <button className="button">{item.button}</button>
                        </div>
                      </div>
                      <span className="replies">{item.replies}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Carousel>
      <button className="btn">
        <FormattedMessage id="view" />
      </button>
    </div>
  );
};

export default Testimonials;
