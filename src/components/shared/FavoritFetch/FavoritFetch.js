import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchFavorite = () => {
  const [Favorit, setFavoritData] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Favorite.json`;
        case "sq-AL":
          return `/API/Favorite-AL.json`;
        case "de-DE":
          return `/API/Favorite-DE.json`;
        default:
          return `/API/Favorite.json`;
      }
    };

    const GetArticleDatas = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setFavoritData(response.data);
      } catch (error) {
        console.log("Error");
      }
    };

    GetArticleDatas();
  }, [language]);

  return Favorit;
};

export default useFetchFavorite;
