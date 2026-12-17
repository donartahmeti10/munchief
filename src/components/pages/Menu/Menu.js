import React, { useState } from "react";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import "./menu.scss";
import { GiHamburger, GiFullPizza, GiChickenOven } from "react-icons/gi";
import { FormattedMessage } from "react-intl";
import { FaShapes } from "react-icons/fa";
import { LuSandwich } from "react-icons/lu";
import { HiOutlineCake } from "react-icons/hi";
import { BiDollar } from "react-icons/bi";
import { IoMdArrowForward } from "react-icons/io";
import useFetchMenu from "../../shared/MenuFetch/MenuFetch";
import { IoSearchSharp } from "react-icons/io5";
import { MdOutlineSubdirectoryArrowLeft } from "react-icons/md";

const Menu = () => {
  const menuData = useFetchMenu();
  const [email, setEmail] = useState("");

  return (
    <div className="menu-container">
      <h1 data-aos="fade-down">
        <FormattedMessage id="menu-text" />
      </h1>
      <Tabs>
        <TabList>
          <Tab data-aos="fade-right" className="tc">
            <FaShapes />
            <FormattedMessage id="menu-text1" />
          </Tab>
          <Tab data-aos="fade-right" className="tc">
            <GiHamburger />
            <FormattedMessage id="menu-text2" />
          </Tab>
          <Tab data-aos="fade-right" className="tc">
            <LuSandwich />
            <FormattedMessage id="menu-text3" />
          </Tab>
          <Tab data-aos="fade-left" className="tc">
            <GiFullPizza />
            <FormattedMessage id="menu-text4" />
          </Tab>
          <Tab data-aos="fade-left" className="tc">
            <GiChickenOven />
            <FormattedMessage id="menu-text5" />
          </Tab>
          <Tab data-aos="fade-left" className="tc">
            <HiOutlineCake />
            <FormattedMessage id="menu-text6" />
          </Tab>
        </TabList>
        <div data-aos="fade-right" className="email-container">
          <span>
          <IoSearchSharp />
          </span>
          <FormattedMessage id="enter-your-email2">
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
          <small>
          <MdOutlineSubdirectoryArrowLeft />
          </small>
        </div>
        {menuData.map((group, index) => (
          <TabPanel key={index}>
            <div className={group.cls}>
              <div className="card-menu">
                {group.items.map((item, idx) => (
                  <div key={idx} className="menu-item">
                    <img
                      data-aos="flip-left"
                      src={item.img}
                      alt={item.title}
                      className="image1"
                    />
                    <div data-aos="flip-left" className="shadow" />
                    <div className="menu-details">
                      <h3>{item.title}</h3>
                      <p>
                        <BiDollar />
                        {item.price}
                      </p>
                      <span>
                        {item.order}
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
      <button className="button">
        <FormattedMessage id="load" />
      </button>
    </div>
  );
};

export default Menu;
