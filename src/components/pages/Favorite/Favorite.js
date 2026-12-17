import React, { useState } from "react";
import "./favorit.scss";
import { FormattedMessage } from "react-intl";
import useFetchFavorite from "../../shared/FavoritFetch/FavoritFetch";
import Carousel from "react-elastic-carousel";
import { FaHeart } from "react-icons/fa";
import { IoSearchSharp } from "react-icons/io5";
import { MdOutlineSubdirectoryArrowLeft } from "react-icons/md";


const Favorite = () => {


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

const favoriteData = useFetchFavorite();
const [email, setEmail] = useState("");

  return (
    <div className="favorite">
      <div className="img1"></div>
      <div className="img2"></div>
      <div className="img3"></div>
      <div className="img4"></div>
      <div className="img5"></div>
      <div className="img6"></div>
      <div className="img7"></div>
      <div className="img8"></div>
      <div className="img9"></div>
      <div className="img10"></div>
      <div className="img11"></div>

      <div className="top-favorite">
        <h1 data-aos="fade-right">
          <FormattedMessage
            id="favorite-text"
          />
        </h1>
        <p data-aos="fade-left">
          <FormattedMessage
            id="favorite-text1"
          />
        </p>
        <div data-aos="fade-right" className="email-container">
        <span>
          <IoSearchSharp />
          </span>
        <FormattedMessage id="enter-your-email1">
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
      </div>
      <div className="middle-favorite">
      <Carousel
        ref={carouselRef}
        onPrevStart={onPrevStart}
        onNextStart={onNextStart}
        disableArrowsOnEnd={false}>
          {favoriteData.map((group, index) => (
            <div key={index} className={group.cls}>
              <div 
                className="card-menu"
              >
                {group.items.map((item, idx) => (
                  <div key={idx}  className="menu-item"  data-aos="flip-right"> 
                    <div className="top-chosen">
                      <img src={item.img} className="image1" alt={item.title} />
                    </div>                   
                    <div className="bottom-chosen">
                      <div className="line-text">
                        <h2>{item.title}</h2>
                        <div data-aos="fade-down" className="border">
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
                          <button data-aos="fade-right" className="button">{item.button}</button>
                        </div>
                        <div data-aos="fade-left" className="heart">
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
  );
};

export default Favorite;
