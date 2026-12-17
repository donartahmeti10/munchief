import React, { useState } from "react";
import "./filter.scss";
import { FiFilter } from "react-icons/fi";
import { FormattedMessage } from "react-intl";
import { IoLocationOutline } from "react-icons/io5";
import { FaStar } from "react-icons/fa6";
import { IoIosArrowDown } from "react-icons/io";
import { FaHeart } from "react-icons/fa";
import useFetchFilter from "../../shared/FilterFetch/Filter";
import National from "./National";
import { MdKeyboardArrowDown } from "react-icons/md";
import Carousel from "react-elastic-carousel";
import useFetchNewest from "../../shared/NewestFetch/NewestFetch";

const Filter = () => {
  const filterData = useFetchFilter();
  const newestData = useFetchNewest();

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

  const [checkedCheckboxes, setCheckedCheckboxes] = useState({
    burger: false,
    sandwich: false,
    pizza: false,
    salad: false,
    pasta: false,
    steak: false,
    cheese: false,
    desert: false,
    pancakes: false,
    waffle: false,
    curry: false,
    delivery: false,
    pickup: false,
    star5: false,
    star4: false,
    star3: false,
    star2: false,
    star1: false,
    italian: false,
    french: false,
    thai: false,
    japanese: false,
    chinese: false,
    greek: false,
    fastFood: false,
    bar: false,
    fineDining: false,
    steakhouse: false,
    casualDining: false,
  });
  const handleCheckboxChange = (event) => {
    const { name, checked } = event.target;
    setCheckedCheckboxes((prevState) => ({
      ...prevState,
      [name]: checked,
    }));
  };

  const handleResetFilters = () => {
    setCheckedCheckboxes({
      burger: false,
      sandwich: false,
      pizza: false,
      salad: false,
      pasta: false,
      steak: false,
      cheese: false,
      desert: false,
      pancakes: false,
      waffle: false,
      curry: false,
      delivery: false,
      pickup: false,
      star5: false,
      star4: false,
      star3: false,
      star2: false,
      star1: false,
      italian: false,
      french: false,
      thai: false,
      japanese: false,
      chinese: false,
      greek: false,
      fastFood: false,
      bar: false,
      fineDining: false,
      steakhouse: false,
      casualDining: false,
    });
  };

  return (
    <div className="filter-container">
      <div className="nationall">
        <National />
      </div>
      <div className="left-filter">
        <div className="top-filter">
          <FiFilter data-aos="fade-right" />
          <p data-aos="fade-left">
            <FormattedMessage id="filter-text1" />
          </p>
          <span onClick={handleResetFilters}>
            <FormattedMessage id="filter-text2" />
          </span>
        </div>
        <div className="top1-filter">
          <IoLocationOutline data-aos="fade-right" />
          <p data-aos="fade-left">
            <FormattedMessage id="filter-text3" />
          </p>
          <span>
            <FormattedMessage id="filter-text4" />
          </span>
        </div>
        <div className="burgers">
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="burger"
              className="check"
              checked={checkedCheckboxes.burger}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="burger-text1" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="sandwich"
              className="check"
              checked={checkedCheckboxes.sandwich}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="burger-text2" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="pizza"
              className="check"
              checked={checkedCheckboxes.pizza}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="burger-text3" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="salad"
              className="check"
              checked={checkedCheckboxes.salad}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="burger-text4" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="pasta"
              className="check"
              checked={checkedCheckboxes.pasta}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="burger-text5" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="steak"
              className="check"
              checked={checkedCheckboxes.steak}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="burger-text6" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="cheese"
              className="check"
              checked={checkedCheckboxes.cheese}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="burger-text7" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="desert"
              className="check"
              checked={checkedCheckboxes.desert}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="burger-text8" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="pancakes"
              className="check"
              checked={checkedCheckboxes.pancakes}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="burger-text9" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="waffle"
              className="check"
              checked={checkedCheckboxes.waffle}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="burger-text10" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="curry"
              className="check"
              checked={checkedCheckboxes.curry}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="burger-text11" />
            </p>
          </div>
        </div>
        <div className="food-for">
          <h4>
            <FormattedMessage id="food-for1" />
          </h4>
          <div className="line-food">
            <div className="line">
              <input
                data-aos="fade-right"
                type="checkbox"
                name="delivery"
                className="check"
                checked={checkedCheckboxes.delivery}
                onChange={handleCheckboxChange}
              />
              <p data-aos="fade-left">
                <FormattedMessage id="food-for2" />
              </p>
            </div>
            <div className="line">
              <input
                data-aos="fade-right"
                type="checkbox"
                name="pickup"
                className="check"
                checked={checkedCheckboxes.pickup}
                onChange={handleCheckboxChange}
              />
              <p data-aos="fade-left">
                <FormattedMessage id="food-for3" />
              </p>
            </div>
          </div>
        </div>
        <div className="rating">
          <h4>
            <FormattedMessage id="rating1" />
          </h4>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="star5"
              className="check"
              checked={checkedCheckboxes.star5}
              onChange={handleCheckboxChange}
            />
            <FaStar className="orange" />
            <FaStar className="orange" />
            <FaStar className="orange" />
            <FaStar className="orange" />
            <FaStar className="orange" />
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="star4"
              className="check"
              checked={checkedCheckboxes.star4}
              onChange={handleCheckboxChange}
            />
            <FaStar className="orange" />
            <FaStar className="orange" />
            <FaStar className="orange" />
            <FaStar className="orange" />
            <FaStar className="grey" />
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="star3"
              className="check"
              checked={checkedCheckboxes.star3}
              onChange={handleCheckboxChange}
            />
            <FaStar className="orange" />
            <FaStar className="orange" />
            <FaStar className="orange" />
            <FaStar className="grey" />
            <FaStar className="grey" />
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="star2"
              className="check"
              checked={checkedCheckboxes.star2}
              onChange={handleCheckboxChange}
            />
            <FaStar className="orange" />
            <FaStar className="orange" />
            <FaStar className="grey" />
            <FaStar className="grey" />
            <FaStar className="grey" />
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="star1"
              className="check"
              checked={checkedCheckboxes.star1}
              onChange={handleCheckboxChange}
            />
            <FaStar className="orange" />
            <FaStar className="grey" />
            <FaStar className="grey" />
            <FaStar className="grey" />
            <FaStar className="grey" />
          </div>
        </div>
        <div className="national">
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="italian"
              className="check"
              checked={checkedCheckboxes.italian}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="national-text1" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="french"
              className="check"
              checked={checkedCheckboxes.french}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="national-text2" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="thai"
              className="check"
              checked={checkedCheckboxes.thai}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="national-text3" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="japanese"
              className="check"
              checked={checkedCheckboxes.japanese}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="national-text4" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="chinese"
              className="check"
              checked={checkedCheckboxes.chinese}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="national-text5" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="greek"
              className="check"
              checked={checkedCheckboxes.greek}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="national-text6" />
            </p>
          </div>
        </div>
        <div className="type">
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="fastFood"
              className="check"
              checked={checkedCheckboxes.fastFood}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="type-text1" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="bar"
              className="check"
              checked={checkedCheckboxes.bar}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="type-text2" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="fineDining"
              className="check"
              checked={checkedCheckboxes.fineDining}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="type-text3" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="steakhouse"
              className="check"
              checked={checkedCheckboxes.steakhouse}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage id="type-text4" />
            </p>
          </div>
          <div className="line">
            <input
              data-aos="fade-right"
              type="checkbox"
              name="casualDining"
              className="check"
              checked={checkedCheckboxes.casualDining}
              onChange={handleCheckboxChange}
            />
            <p data-aos="fade-left">
              <FormattedMessage
                id="type-text5"
                defaultMessage="Casual Dining"
              />
            </p>
          </div>
        </div>
      </div>
      <div className="right-filter">
        <div className="top-right">
          <h3>
            <FormattedMessage id="right-text1" />
          </h3>
          <h3>
            <FormattedMessage id="right-text2" />
          </h3>
        </div>
        <div className="top1-right">
          <div className="all">
            <button className="button">
              <FormattedMessage id="all" />
            </button>
            <button className="btn1">
              <FormattedMessage id="open" />
            </button>
          </div>
          <div className="reviews">
            <button className="btn2">
              <FormattedMessage id="reviews" />
              <IoIosArrowDown />
            </button>
          </div>
        </div>

        <div className="middle-filter">
          {filterData.map((group, index) => (
            <div key={index} className={group.cls}>
              <div className="card-menu">
                {group.items.map((item, idx) => (
                  <div key={idx} className="menu-item" data-aos="flip-down">
                    <div className="top-chosen">
                      <img src={item.img} className="image1" alt={item.title} />
                      <div className={item.shadow}>
                        <h6>{item.closed}</h6>
                      </div>
                    </div>

                    <div className="bottom-chosen">
                      <div className="line-text">
                        <h2>{item.title}</h2>
                        <div className="border">
                          <img
                            src={item.stars}
                            className="stars"
                            alt={item.title}
                          />
                        </div>
                      </div>
                      <div className="city">
                        <span>{item.price}</span>
                        <p>{item.served}</p>
                      </div>
                      <div className="line-food">
                        <div className="box-food">
                          <span>{item.choice}</span>
                        </div>
                        <div className="box-food">
                          <span>{item.choice1}</span>
                        </div>
                        <div className="box-food">
                          <span>{item.choice2}</span>
                        </div>
                      </div>
                      <div className="line-bottom">
                        <div className="right-button">
                          <button className="button">{item.button}</button>
                        </div>
                        <div className="heart">
                          <FaHeart />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="bottom-text">
            <small>
              <FormattedMessage id="load" />
            </small>
            <MdKeyboardArrowDown />
          </div>

          <div className="bottom">
            <h2>
              <FormattedMessage id="around" />
            </h2>
            <Carousel
              ref={carouselRef}
              onPrevStart={onPrevStart}
              onNextStart={onNextStart}
              disableArrowsOnEnd={false}
            >
              {newestData.map((group, index) => (
                <div key={index} className={group.cls}>
                  <div className="card-menu">
                    {group.items.map((item, idx) => (
                      <div key={idx} className="menu-item" data-aos="zoom-in">
                        <div className="top-chosen">
                          <img
                            src={item.img}
                            className="image1"
                            alt={item.title}
                          />
                        </div>
                        <div className="bottom-chosen">
                          <div className="line-text">
                            <h2>{item.title}</h2>
                            <div className="border">
                              <p>{item.user}</p>
                            </div>
                          </div>
                          <div className="city">
                            <span>{item.price}</span>
                            <p>{item.served}</p>
                          </div>
                          <div className="line-food">
                            <div className="box-food">
                              <span>{item.choice}</span>
                            </div>
                            <div className="box-food">
                              <span>{item.choice1}</span>
                            </div>
                            <div className="box-food">
                              <span>{item.choice2}</span>
                            </div>
                          </div>
                          <div className="line-bottom">
                            <div className="right-button">
                              <button className="button">{item.button}</button>
                            </div>
                            <div className="heart">
                              <FaHeart />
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
        </div>
      </div>
    </div>
  );
};

export default Filter;
