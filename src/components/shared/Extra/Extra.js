import React,{useState} from "react";
import "./extra.scss";
import { FormattedMessage } from "react-intl";
import { MdKeyboardArrowDown } from "react-icons/md";
import useFetchCheck from "../ChoiceFetch/ChoiceFetch";
import { IoClose } from "react-icons/io5";

const Extra = (props) => {
  const checkData = useFetchCheck();
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen1, setIsOpen1] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const { selectedExtraData } = props;


  return (
    <div className="extra-container">
      <div className="extra">
      <div className="top-extra">
        <div className="add-item">
        <IoClose onClick={props.onClose} />
          <div className="top-add">
            <img src={selectedExtraData.img} className="img1" alt={selectedExtraData.title} />
          </div>
          <div className="bottom-add">
            <h2>{selectedExtraData.title}</h2>
            <small>{selectedExtraData.price}</small>
            <span>{selectedExtraData.content}</span>
          </div>
        </div>
      </div>
        {/* <div className="image"></div>
        <div className="top">
          <h1>
            <FormattedMessage id="bg1"  />
          </h1>
          <small>
            <FormattedMessage id="bg2" />
          </small>
          <p>
            <FormattedMessage
              id="bg3"
            />
          </p>
          <div className="line">
            <span>
              <FormattedMessage id="bg4" />
            </span>
          </div>
        </div> */}
        <div className="side">
            <div className="side-extra">
          <div className="left-extra">
            <span>
              <FormattedMessage id="bg5"  />
            </span>
            <p>
              <FormattedMessage
                id="bg6"
              />
            </p>
          </div>
          <div className="right-extra" onClick={() => setIsOpen(!isOpen)}>
            <MdKeyboardArrowDown />
          </div>
          </div>
          {isOpen && (
          <div className="middle-check">
            {checkData.map((group, index) => (
              <div key={index} className={group.cls}>

                <div className="card-menu">
                  {group.items.map((item, idx) => (
                    <div key={idx} className="menu-item">
                     
                      <div className="top-chosen">
                        <img src={item.img} className="image1"  alt={item.title} />
                        <div className="shadow"></div>
                      </div>
                      <div className="bottom-chosen">
                        <h2>{item.title}</h2>
                        <span>{item.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
           )}
        </div>
        <div className="side">
            <div className="side-extra">
          <div className="left-extra">
            <span>
              <FormattedMessage id="modify" />
            </span>
            <p>
              <FormattedMessage
                id="bg6"
              />
            </p>
          </div>
          <div className="right-extra" onClick={() => setIsOpen1(!isOpen1)}>
            <MdKeyboardArrowDown />
          </div>
          </div>
          {isOpen1 && (
          <div className="middle-check">
            {checkData.map((group, index) => (
              <div key={index} className={group.cls}>
                <div className="card-menu">
                  {group.items.map((item, idx) => (
                    <div key={idx} className="menu-item">
                      <div className="top-chosen">
                        <img src={item.img} className="image1"  alt={item.title} />
                        <div className="shadow"></div>
                      </div>
                      <div className="bottom-chosen">
                        <h2>{item.title}</h2>
                        <span>{item.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
           )}
        </div>
        <div className="side">
            <div className="side-extra">
          <div className="left-extra">
            <span>
              <FormattedMessage id="drink" />
            </span>
            <p>
              <FormattedMessage
                id="bg6"
              />
            </p>
          </div>
          <div className="right-extra" onClick={() => setIsOpen2(!isOpen2)}>
            <MdKeyboardArrowDown />
          </div>
          </div>
          {isOpen2 && (
          <div className="middle-check">
            {checkData.map((group, index) => (
              <div key={index} className={group.cls}>
                <div className="card-menu">
                  {group.items.map((item, idx) => (
                    <div key={idx} className="menu-item">
                      <div className="top-chosen">
                        <img src={item.img} className="image1"  alt={item.title} />
                        <div className="shadow"></div>
                      </div>
                      <div className="bottom-chosen">
                        <h2>{item.title}</h2>
                        <span>{item.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
           )}
        </div>
        <div className="side">
            <div className="side-extra">
          <div className="left-extra">
            <span>
              <FormattedMessage id="modify-meat" />
            </span>
            <p>
              <FormattedMessage
                id="bg6"
              />
            </p>
          </div>
          <div className="right-extra" onClick={() => setIsOpen3(!isOpen3)}>
            <MdKeyboardArrowDown />
          </div>
          </div>
          {isOpen3 && (
          <div className="middle-check">
            {checkData.map((group, index) => (
              <div key={index} className={group.cls}>
                <div className="card-menu">
                  {group.items.map((item, idx) => (
                    <div key={idx} className="menu-item">
                      <div className="top-chosen">
                        <img src={item.img} className="image1"  alt={item.title} />
                        <div className="shadow"></div>
                      </div>
                      <div className="bottom-chosen">
                        <h2>{item.title}</h2>
                        <span>{item.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
           )}
        </div>

        <button className="button">
          <FormattedMessage id="cart" />
        </button>
      </div>
      <div className="backdrop" onClick={props.onClose}>
      </div>
    </div>
  );
};

export default Extra;
