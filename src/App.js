import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route  } from "react-router-dom";
import "./App.scss";
import { IntlProvider } from "react-intl";
import { translate } from "./translation/translate";
import { useSelector } from "react-redux";
import ScrollToTop from "./ScrollToTop";
import Aos from "aos";
import "aos/dist/aos.css";
import Loading from "./components/shared/Loading/Loading";

const Home = lazy(() => import('./pages/Home/Home'))
const AboutPage = lazy(() => import('./pages/About/AboutPage'))
const Support = lazy(() => import('./pages/Support/Support'))
const RestPage = lazy(() => import('./pages/Restaurant/RestPage'))
const LoginPage = lazy(() => import('./pages/Login/LoginPage'))
const SignUpPage = lazy(() => import('./pages/SignUpPage/SignUpPage'))
const AddressPage = lazy(() => import('./pages/AddressPage/AddressPage'))


function App() {
  const language = useSelector((state) => state.language.language);

  useEffect(() => {
    Aos.init({
      duration: 1250,
      once: true,
    });
  }, []);

  return (
    <Router>
      <Suspense fallback={<Loading />}>
      <IntlProvider
        locale={language}
        formats={{ translate: "translate" }}
        messages={translate[language]}
      >
        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/support" element={<Support />} />
          <Route path="/restaurant" element={<RestPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/address" element={<AddressPage />} />
        </Routes>

         </IntlProvider>
         </Suspense>
    </Router>
  );
}

export default App;
