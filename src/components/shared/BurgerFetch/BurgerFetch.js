import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchBurgers = () => {
  const [burgers, setBurgersData] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Burgers.json`;
        case "sq-AL":
          return `/API/Burgers-AL.json`;
        case "de-DE":
          return `/API/Burgers-DE.json`;
        default:
          return `/API/Burgers.json`;
      }
    };

    const GetCityData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setBurgersData(response.data);
      } catch (error) {
        console.error("Error fetching city data:", error);
      }
    };

    GetCityData();
  }, [language]);

  return burgers;
};

export default useFetchBurgers;
