import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchRating = () => {
  const [Rating, setRatingData] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Rating.json`;
        case "sq-AL":
          return `/API/Rating-AL.json`;
        case "de-DE":
          return `/API/Rating-DE.json`;
        default:
          return `/API/Rating.json`;
      }
    };

    const GetArticleDatas = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setRatingData(response.data);
      } catch (error) {
        console.log("Error");
      }
    };

    GetArticleDatas();
  }, [language]);

  return Rating;
};

export default useFetchRating;
