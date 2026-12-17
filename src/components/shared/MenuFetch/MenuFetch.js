import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchMenu = () => {
  const [Menu, setMenuData] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/YourMenu.json`;
        case "sq-AL":
          return `/API/YourMenu-AL.json`;
        case "de-DE":
          return `/API/YourMenu-DE.json`;
        default:
          return `/API/YourMenu.json`;
      }
    };

    const GetArticleDatas = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setMenuData(response.data);
      } catch (error) {
        console.log("Error");
      }
    };

    GetArticleDatas();
  }, [language]);

  return Menu;
};

export default useFetchMenu;
