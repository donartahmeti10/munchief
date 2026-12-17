import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchOffers = () => {
  const [offers, setOffersData] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Offers.json`;
        case "sq-AL":
          return `/API/Offers-AL.json`;
        case "de-DE":
          return `/API/Offers-DE.json`;
        default:
          return `/API/Offers.json`;
      }
    };

    const GetCityData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setOffersData(response.data);
      } catch (error) {
        console.error("Error fetching city data:", error);
      }
    };

    GetCityData();
  }, [language]);

  return offers;
};

export default useFetchOffers;
