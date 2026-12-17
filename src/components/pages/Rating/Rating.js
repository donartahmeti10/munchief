import React from "react";
import "./rating.scss";
import useFetchRating from "../../shared/RatingFetch/RatingFetch";
import Carousel from "react-elastic-carousel";
import { FaStar } from "react-icons/fa6";
import { FormattedMessage } from "react-intl";

const Rating = () => {
  const breakPoints = [
    { width: 1, itemsToShow: 1 },
    { width: 600, itemsToShow: 1 },
    { width: 850, itemsToShow: 1 },
  ];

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

  const ratingData = useFetchRating();

  return (
    <div className="rating-container">
      <h1>
        <FormattedMessage id="rating-text" />
      </h1>
      <span>
        {" "}
        <FormattedMessage
          id="rating-text1"
        />
      </span>
      <Carousel
        breakPoints={breakPoints}
        ref={carouselRef}
        onPrevStart={onPrevStart}
        onNextStart={onNextStart}
        disableArrowsOnEnd={false}
      >
        {ratingData.map((props) => (
          <div  data-aos="flip-up" className="wrapper">
            <h2>{props.title}</h2>
            <p>{props.text}</p>
            <div className="stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
          </div>
        ))}
      </Carousel>
      <button className="button">
        <FormattedMessage id="view" />
      </button>
    </div>
  );
};

export default Rating;
