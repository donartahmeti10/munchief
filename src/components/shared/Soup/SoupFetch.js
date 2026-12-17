import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchSoup = () => {
  const [soup, setSoupData] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Soup.json`;
        case "sq-AL":
          return `/API/Soup-AL.json`;
        case "de-DE":
          return `/API/Soup-DE.json`;
        default:
          return `/API/Soup.json`;
      }
    };

    const GetCityData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setSoupData(response.data);
      } catch (error) {
        console.error("Error fetching city data:", error);
      }
    };

    GetCityData();
  }, [language]);

  return soup;
};

export default useFetchSoup;
