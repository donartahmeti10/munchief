import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchDrink = () => {
  const [drink, setDrinkData] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Drink.json`;
        case "sq-AL":
          return `/API/Drink-AL.json`;
        case "de-DE":
          return `/API/Drink-DE.json`;
        default:
          return `/API/Drink.json`;
      }
    };

    const GetCityData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setDrinkData(response.data);
      } catch (error) {
        console.error("Error fetching city data:", error);
      }
    };

    GetCityData();
  }, [language]);

  return drink;
};

export default useFetchDrink;
