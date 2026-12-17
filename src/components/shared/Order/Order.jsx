import React,{ useState} from "react";
import "./order.scss";
import { Data1 } from "./data";
import CountUp from "react-countup";
import VisibilitySensor from "react-visibility-sensor";

const Order = () => {
    const [viewPortEntered, setViewPortEntered] = useState(false);

  return (
    <div className="order-container">
      {Data1.map((props) => {
        return (
          <div className="order">
            <div className="image-contaniner">
              <div
                className="icon"
                style={{ content: `url(${props.image})` }}
              ></div>
            </div>
            <div className="border"></div>
            <div className="nr">
              <CountUp
                end={props.number}
                duration={1.75}
                useEasing={true}
                start={viewPortEntered ? null : 10}
              >
                {({ countUpRef }) => {
                  return (
                    <VisibilitySensor
                      active={!viewPortEntered}
                      onChange={(isVisible) => {
                        if (isVisible) {
                          setViewPortEntered(true);
                        }
                      }}
                      delayedCall
                    >
                      <span ref={countUpRef}></span>
                    </VisibilitySensor>
                  );
                }}
              </CountUp>
            </div>
            <p>{props.text}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Order;
