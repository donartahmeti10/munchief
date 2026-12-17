import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchChosen = () => {
  const [chosenData, setChosenData] = useState([]);
  const language = useSelector((state) => state.language.language);

  const getApiLinkForLanguage = (language) => {
    switch (language) {
      case "en-GB":
        return `/API/Our-Chosen.json`;
      case "sq-AL":
        return `/API/Our-Chosen-AL.json`;
      case "de-DE":
        return `/API/Our-Chosen-DE.json`;
      default:
        return `/API/Our-Chosen.json`;
    }
  };

  useEffect(() => {
    const getChosenData = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setChosenData(response.data);
      } catch (error) {
        console.error("Error fetching chosen data:", error);
      }
    };

    getChosenData();
  }, [language]);

  return chosenData;
};

export default useFetchChosen;
