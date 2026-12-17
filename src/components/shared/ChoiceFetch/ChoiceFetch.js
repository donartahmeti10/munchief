import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchCheck = () => {
  const [check, setCheckData] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Choice.json`;
        case "sq-AL":
          return `/API/Choice-AL.json`;
        case "de-DE":
          return `/API/Choice-DE.json`;
        default:
          return `/API/Choice.json`;
      }
    };

    const GetCityData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setCheckData(response.data);
      } catch (error) {
        console.error("Error fetching city data:", error);
      }
    };

    GetCityData();
  }, [language]);

  return check;
};

export default useFetchCheck;
