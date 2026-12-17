import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchAppetizers = () => {
  const [appetizers, setAppetizersData] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Appetizers.json`;
        case "sq-AL":
          return `/API/Appetizers-AL.json`;
        case "de-DE":
          return `/API/Appetizers-DE.json`;
        default:
          return `/API/Appetizers.json`;
      }
    };

    const GetCityData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setAppetizersData(response.data);
      } catch (error) {
        console.error("Error fetching city data:", error);
      }
    };

    GetCityData();
  }, [language]);

  return appetizers;
};

export default useFetchAppetizers;
