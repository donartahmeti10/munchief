import React, { useState } from "react";
import "./burgers.scss";
import { FormattedMessage } from "react-intl";
import { IoMdRestaurant } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import Carousel from "react-elastic-carousel";
import useFetchBurgers from "../../shared/BurgerFetch/BurgerFetch";
import { FaPlus } from "react-icons/fa";
import Extra from "../../shared/Extra/Extra";

const Burgers = () => {
  const burgersData = useFetchBurgers();
  const [isExtraOpen, setIsExtraOpen] = useState(false);
  const [selectedExtraData, setSelectedExtraData] = useState(null);

  const carouselRef = React.useRef(null);
  const onNextStart = (currentItem, nextItem) => {
    if (currentItem.index === nextItem.index) {
      carouselRef.current.goTo(0);
    }
  };
  const onPrevStart = (currentItem, nextItem) => {
    if (currentItem.index === nextItem.index) {
      carouselRef.current.goTo("single-slide".length);
    }
  };

  const handleAddExtra = (data) => {
    setSelectedExtraData(data);
    setIsExtraOpen(true);
  };

  return (
    <div className="burgers-container">
      <h1>
        <IoMdRestaurant />
        <FormattedMessage id="burgers-text1" />
      </h1>
      <div className="top-burgers">
        <small data-aos="fade-right">
          <FormattedMessage id="right-text1" />
        </small>
        <small data-aos="fade-left">
          <FormattedMessage id="right-text2" />
        </small>
      </div>
      <div className="top-burgers1">
        <div data-aos="fade-right" className="left-buttons">
          <button className="button">
            <FormattedMessage id="all" />
          </button>
          <button className="btn1">
            <FormattedMessage id="burgers" />
          </button>
          <button className="btn1">
            <FormattedMessage id="appetizers" />
          </button>
          <button className="btn1">
            <FormattedMessage id="deserts" />
          </button>
          <button className="btn1">
            <FormattedMessage id="beverages" />
          </button>
        </div>
        <div data-aos="fade-left" className="right-buttons">
          <button className="btn1">
            <FormattedMessage id="price" />
            <IoIosArrowDown />
          </button>
        </div>
      </div>

      <div className="middle-burgers">
        <Carousel
          ref={carouselRef}
          onPrevStart={onPrevStart}
          onNextStart={onNextStart}
          disableArrowsOnEnd={false}
        >
          {burgersData.map((group, index) => (
            <div key={index} className={group.cls}>
              <div className="card-menu">
                {group.items.map((item, idx) => (
                  <div key={idx} className="menu-item">
                    <div data-aos="fade-down" className="top-chosen">
                      <img src={item.img} className="image1" alt={item.title} />
                    </div>
                    <div data-aos="flip-right" className="bottom-chosen">
                      <h2>{item.title}</h2>
                      <div className="price">
                        <span>{item.price}</span>
                      </div>
                      <div className="house">
                        <small>{item.content}</small>
                      </div>
                      <div className="line-bottom">
                        <div className="right-button">
                          <button className="button">{item.button}</button>
                        </div>
                        <div className="right-btn">
                          <button
                            className="btn2"
                            onClick={() => handleAddExtra(item)}
                          >
                            <FaPlus />
                            <FormattedMessage id="add-extra" />
                          </button>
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
      {isExtraOpen && (
        <Extra
          onClose={() => setIsExtraOpen(false)}
          selectedExtraData={selectedExtraData}
        />
      )}
    </div>
  );
};

export default Burgers;
