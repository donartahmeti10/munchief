import React,{useState} from "react";
import "./appetizers.scss";
import { FormattedMessage } from "react-intl";
import Carousel from "react-elastic-carousel";
import { FaPlus } from "react-icons/fa";
import useFetchAppetizers from "../../shared/Appetizers/Appetizers";
import { IoFastFood } from "react-icons/io5";
import Extra from "../../shared/Extra/Extra";


const Appetizers = () => {

    const appetizersData = useFetchAppetizers();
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
    <div className="appetizers-container">
      <h1>
      <IoFastFood />
        <FormattedMessage id="appetizers1" />
      </h1>

<div className="middle-appetizers">
      <Carousel ref={carouselRef}
        onPrevStart={onPrevStart}
        onNextStart={onNextStart}
        disableArrowsOnEnd={false}>
            {appetizersData.map((group, index) => (
            <div key={index} className={group.cls}>
              <div 
                className="card-menu"
              >
                {group.items.map((item, idx) => (
                  <div key={idx}  className="menu-item" data-aos="zoom-in"> 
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

export default Appetizers;
