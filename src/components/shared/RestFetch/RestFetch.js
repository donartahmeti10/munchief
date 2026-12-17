// useFetchRest.js

import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchRest = () => {
  const [restData, setRestData] = useState([]);
  const language = useSelector((state) => state.language.language);

  const getApiLinkForLanguage = useCallback((language) => {
    switch (language) {
      case "en-GB":
        return `/API/Restaurant.json`;
      case "sq-AL":
        return `/API/Restaurant-AL.json`;
      case "de-DE":
        return `/API/Restaurant-DE.json`;
      default:
        return `/API/Restaurant.json`;
    }
  }, []);

  const getRestData = useCallback(async () => {
    const apiLink = getApiLinkForLanguage(language);
    try {
      const response = await axios.get(apiLink);
      setRestData(response.data);
    } catch (error) {
      console.log("Error fetching restaurant data:", error);
    }
  }, [language, getApiLinkForLanguage]);

  useEffect(() => {
    getRestData();
  }, [getRestData]);

  return restData;
};

export default useFetchRest;
