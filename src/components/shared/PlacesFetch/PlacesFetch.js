import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchPlaces = () => {
  const [places, setPlacesData] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Places.json`;
        case "sq-AL":
          return `/API/Places-AL.json`;
        case "de-DE":
          return `/API/Places-DE.json`;
        default:
          return `/API/Places.json`;
      }
    };

    const GetPlacesData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setPlacesData(response.data);
      } catch (error) {
        console.error("Error fetching places data:", error);
      }
    };

    GetPlacesData();
  }, [language]);

  return places;
};

export default useFetchPlaces;
