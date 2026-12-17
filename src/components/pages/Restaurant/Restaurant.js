import React from "react";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import "./restaurant.scss";
import { GiHamburger, GiSteak } from "react-icons/gi";
import { FormattedMessage } from "react-intl";
import { FaShapes } from "react-icons/fa";
import { HiOutlineCake } from "react-icons/hi";
import { IoMdArrowForward } from "react-icons/io";
import { FaStar, FaStarHalf  } from "react-icons/fa6";
import { MdOutlineBakeryDining } from "react-icons/md";

import { GiWineGlass } from "react-icons/gi";

import useFetchRest from "../../shared/RestFetch/RestFetch";

const Rest = () => {
  const restData = useFetchRest();

  return (
    <div className="rest-container">
      <h1 data-aos="fade-down">
        <FormattedMessage id="rest-text" />
      </h1>
      <Tabs>
        <TabList>
          <Tab data-aos="fade-right" className="tc">
            <FaShapes />
            <p>
              <FormattedMessage id="rest-text1" />
            </p>
          </Tab>
          <Tab data-aos="fade-right" className="tc">
            <GiHamburger />
            <p>
              <FormattedMessage id="rest-text2" />
            </p>
          </Tab>
          <Tab data-aos="fade-right" className="tc">
          <GiWineGlass />
            <p>
              <FormattedMessage id="rest-text3"/>
            </p>
          </Tab>
          <Tab data-aos="fade-left" className="tc">
          <MdOutlineBakeryDining />
            <p>
              <FormattedMessage id="rest-text4" />
            </p>
          </Tab>
          <Tab data-aos="fade-left" className="tc">
            <HiOutlineCake />
            <p>
              <FormattedMessage id="rest-text5" />
            </p>
          </Tab>
          <Tab data-aos="fade-left" className="tc">
          <GiSteak />
            <p>
              <FormattedMessage id="rest-text6" />
            </p>
          </Tab>
        </TabList>
        {restData.map((group, index) => (
          <TabPanel key={index}>
            <div className={group.cls}>
              <div className="card-menu">
                {group.items.map((item, idx) => (
                  <div key={idx} className="menu-item">
                    <img data-aos="flip-left" src={item.img} alt={item.title} className="image1" />
                    <div data-aos="flip-left" className="shadow" />
                    <div className="menu-details">
                      <h3>{item.title}</h3>
                      <p>
                        {item.price}
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStarHalf />
                      </p>
                      <span>
                        {item.learn}
                        <IoMdArrowForward />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabPanel>
        ))}
      </Tabs>
      <button className="btn">
        <FormattedMessage id="load"/>
      </button>
    </div>
  );
};

export default Rest;
