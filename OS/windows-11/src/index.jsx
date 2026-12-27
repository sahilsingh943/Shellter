import "./storage";
import "./dycalendar";
import "./dycalendar.css";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import App from "./App";
import en from "./en.json";
import store from "./reducers";

i18n.use(initReactI18next).init({
  lng: "en",
  resources: { en: { translation: en } },
  keySeparator: false,
  interpolation: { escapeValue: false },
});

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>,
);
