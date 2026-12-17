import React,{useState} from "react";
import "./soup.scss";
import { FormattedMessage } from "react-intl";
import Carousel from "react-elastic-carousel";
import { FaPlus } from "react-icons/fa";
import { LuSalad } from "react-icons/lu";
import useFetchSoup from "../../shared/Soup/SoupFetch";
import Extra from "../../shared/Extra/Extra";



const Soup = () => {

    const soupData = useFetchSoup();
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
    <div className="soup-container">
      <h1>
      <LuSalad />
        <FormattedMessage id="soup1" />
      </h1>

<div className="middle-soup">
      <Carousel ref={carouselRef}
        onPrevStart={onPrevStart}
        onNextStart={onNextStart}
        disableArrowsOnEnd={false}>
            {soupData.map((group, index) => (
            <div key={index} className={group.cls}>
              <div 
                className="card-menu"
              >
                {group.items.map((item, idx) => (
                  <div key={idx}  className="menu-item"  data-aos="fade-up"
                  data-aos-anchor-placement="top-center"> 
                     <div className="top-chosen">
                      <img src={item.img} className="image1" alt={item.title} />
                    </div>                  
                    <div className="bottom-chosen">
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

export default Soup;
