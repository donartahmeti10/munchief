import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchNewest = () => {
  const [Newest, setNewestData] = useState([]);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Newest.json`;
        case "sq-AL":
          return `/API/Newest-AL.json`;
        case "de-DE":
          return `/API/Newest-DE.json`;
        default:
          return `/API/Newest.json`;
      }
    };

    const GetArticleDatas = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setNewestData(response.data);
      } catch (error) {
        console.log("Error");
      }
    };

    GetArticleDatas();
  }, [language]);

  return Newest;
};

export default useFetchNewest;
