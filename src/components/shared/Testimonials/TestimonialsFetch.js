import { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const useFetchTestimonials = () => {
  const [testimonialsData, setTestimonialsData] = useState([]);
  const [error, setError] = useState(null);
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    const getApiLinkForLanguage = (language) => {
      switch (language) {
        case "en-GB":
          return `/API/Testimonials.json`;
        case "sq-AL":
          return `/API/Testimonials-AL.json`;
        case "de-DE":
          return `/API/Testimonials-DE.json`;
        default:
          return `/API/Testimonials.json`;
      }
    };

    const fetchTestimonials = async () => {
      const apiLink = getApiLinkForLanguage(language);
      try {
        const response = await axios.get(apiLink);
        setTestimonialsData(response.data);
      } catch (error) {
        setError(error);
      }
    };

    fetchTestimonials();
  }, [language]);

  if (error) {
    console.log("Error fetching testimonials:", error);
    return null;
  }

  return testimonialsData;
};

export default useFetchTestimonials;
