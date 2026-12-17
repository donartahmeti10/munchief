import React, { useState } from "react";
import "./national.scss";
import { FiFilter } from "react-icons/fi";
import { FormattedMessage } from "react-intl";
import { IoLocationOutline } from "react-icons/io5";
import { MdKeyboardArrowDown } from "react-icons/md";
import { FaStar } from "react-icons/fa6";

const National = () => {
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

  const [isOpen, setIsOpen] = useState(false);
  const [isFoodForOpen, setIsFoodForOpen] = useState(false);
  const [isRating, setIsRating] = useState(false);
  const [isNational, setIsNational] = useState(false);
  const [isType, setIsType] = useState(false);

  return (
    <div className="national-container">
      <div className="big-box">
        <div className="top-box">
          <div className="top-filter">
            <FiFilter />
            <p>
              <FormattedMessage id="filter-text1" />
            </p>
            <span onClick={handleResetFilters}>
              <FormattedMessage id="filter-text2" />
            </span>
          </div>
          <div className="top1-filter">
            <IoLocationOutline />
            <p>
              <FormattedMessage id="filter-text3" />
            </p>
            <span>
              <FormattedMessage id="filter-text4" />
            </span>
          </div>
        </div>
        <div className="food">
          <div className="top-food" onClick={() => setIsOpen(!isOpen)}>
            <h4>
              <FormattedMessage id="food"  />
            </h4>
            <MdKeyboardArrowDown />
          </div>
          {isOpen && (
            <div className="burgers">
              <div className="line">
                <input
                  type="checkbox"
                  name="burger"
                  className="check"
                  checked={checkedCheckboxes.burger}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage
                    id="burger-text1"
                  />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="sandwich"
                  className="check"
                  checked={checkedCheckboxes.sandwich}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage
                    id="burger-text2"
                  />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="pizza"
                  className="check"
                  checked={checkedCheckboxes.pizza}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage id="burger-text3"  />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="salad"
                  className="check"
                  checked={checkedCheckboxes.salad}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage id="burger-text4"  />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="pasta"
                  className="check"
                  checked={checkedCheckboxes.pasta}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage id="burger-text5"  />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="steak"
                  className="check"
                  checked={checkedCheckboxes.steak}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage id="burger-text6" />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="cheese"
                  className="check"
                  checked={checkedCheckboxes.cheese}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage id="burger-text7" />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="desert"
                  className="check"
                  checked={checkedCheckboxes.desert}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage id="burger-text8"  />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="pancakes"
                  className="check"
                  checked={checkedCheckboxes.pancakes}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage
                    id="burger-text9"
                  />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="waffle"
                  className="check"
                  checked={checkedCheckboxes.waffle}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage
                    id="burger-text10"
                  />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="curry"
                  className="check"
                  checked={checkedCheckboxes.curry}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage id="burger-text11"  />
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="food">
          <div
            className="top-food"
            onClick={() => setIsFoodForOpen(!isFoodForOpen)}
          >
            <h4>
              <FormattedMessage id="food-for"  />
            </h4>
            <MdKeyboardArrowDown />
          </div>
          {isFoodForOpen && (
            <div className="food-for">
              <div className="line-food">
                <div className="line">
                  <input
                    type="checkbox"
                    name="delivery"
                    className="check"
                    checked={checkedCheckboxes.delivery}
                    onChange={handleCheckboxChange}
                  />
                  <p>
                    <FormattedMessage
                      id="food-for2"
                    />
                  </p>
                </div>
                <div className="line">
                  <input
                    type="checkbox"
                    name="pickup"
                    className="check"
                    checked={checkedCheckboxes.pickup}
                    onChange={handleCheckboxChange}
                  />
                  <p>
                    <FormattedMessage id="food-for3"  />
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="food">
          <div className="top-food" onClick={() => setIsRating(!isRating)}>
            <h4>
              <FormattedMessage id="rating"  />
            </h4>
            <MdKeyboardArrowDown />
          </div>
          {isRating && (
            <div className="rating">
              <div className="line">
                <input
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
          )}
        </div>

        <div className="food">
          <div className="top-food" onClick={() => setIsNational(!isNational)}>
            <h4>
              <FormattedMessage
                id="national"
              />
            </h4>
            <MdKeyboardArrowDown />
          </div>
          {isNational && (
            <div className="national">
              <div className="line">
                <input
                  type="checkbox"
                  name="italian"
                  className="check"
                  checked={checkedCheckboxes.italian}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage
                    id="national-text1"
                  />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="french"
                  className="check"
                  checked={checkedCheckboxes.french}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage
                    id="national-text2"
                  />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="thai"
                  className="check"
                  checked={checkedCheckboxes.thai}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage id="national-text3" />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="japanese"
                  className="check"
                  checked={checkedCheckboxes.japanese}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage
                    id="national-text4"
                  />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="chinese"
                  className="check"
                  checked={checkedCheckboxes.chinese}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage
                    id="national-text5"
                  />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="greek"
                  className="check"
                  checked={checkedCheckboxes.greek}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage
                    id="national-text6"
                  />
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="food">
          <div className="top-food" onClick={() => setIsType(!isType)}>
            <h4>
              <FormattedMessage id="type"  />
            </h4>
            <MdKeyboardArrowDown />
          </div>
          {isType && (
            <div className="type">
              <div className="line">
                <input
                  type="checkbox"
                  name="fastFood"
                  className="check"
                  checked={checkedCheckboxes.fastFood}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage
                    id="type-text1"
                  />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="bar"
                  className="check"
                  checked={checkedCheckboxes.bar}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage id="type-text2"  />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="fineDining"
                  className="check"
                  checked={checkedCheckboxes.fineDining}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage
                    id="type-text3"
                  />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="steakhouse"
                  className="check"
                  checked={checkedCheckboxes.steakhouse}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage
                    id="type-text4"
                  />
                </p>
              </div>
              <div className="line">
                <input
                  type="checkbox"
                  name="casualDining"
                  className="check"
                  checked={checkedCheckboxes.casualDining}
                  onChange={handleCheckboxChange}
                />
                <p>
                  <FormattedMessage
                    id="type-text5"
                  />
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default National;
