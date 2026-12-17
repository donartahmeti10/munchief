import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchFilter = () => {
  const [Filter, setFilterData] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Filter.json`;
        case "sq-AL":
          return `/API/Filter-AL.json`;
        case "de-DE":
          return `/API/Filter-DE.json`;
        default:
          return `/API/Filter.json`;
      }
    };

    const GetArticleDatas = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setFilterData(response.data);
      } catch (error) {
        console.log("Error");
      }
    };

    GetArticleDatas();
  }, [language]);

  return Filter;
};

export default useFetchFilter;
