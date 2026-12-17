import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchKids = () => {
  const [kids, setKidsData] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Kids.json`;
        case "sq-AL":
          return `/API/Kids-AL.json`;
        case "de-DE":
          return `/API/Kids-DE.json`;
        default:
          return `/API/Kids.json`;
      }
    };

    const GetCityData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setKidsData(response.data);
      } catch (error) {
        console.error("Error fetching city data:", error);
      }
    };

    GetCityData();
  }, [language]);

  return kids;
};

export default useFetchKids;
