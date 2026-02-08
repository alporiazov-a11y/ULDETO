import { useEffect, useState } from "react";
import Home from "./pages/Home.jsx";
import ColorPage from "./pages/ColorPage.jsx";
import GridPage from "./pages/GridPage.jsx";
import TypePage from "./pages/TypePage.jsx";
import TypoGridPage from "./pages/TypoGridPage.jsx";
import TextureArchivePage from "./pages/TextureArchivePage.jsx";
import { save } from "./lib/storage.js";

export default function App() {
  const [route, setRoute] = useState("home");
  const [typeView, setTypeView] = useState("phone");
  const [appScale, setAppScale] = useState(1);

  useEffect(() => {
    const MIN_WIDTH = 1440;
    const MIN_HEIGHT = 900;

    const computeScale = () => {
      const width = document.documentElement.clientWidth || window.innerWidth || MIN_WIDTH;
      const height = document.documentElement.clientHeight || window.innerHeight || MIN_HEIGHT;
      const scale = Math.min(1, width / MIN_WIDTH, height / MIN_HEIGHT);
      return Number.isFinite(scale) && scale > 0 ? scale : 1;
    };

    const updateScale = () => setAppScale(computeScale());

    updateScale();
    window.addEventListener("resize", updateScale);
    window.addEventListener("orientationchange", updateScale);
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", updateScale);
    }

    return () => {
      window.removeEventListener("resize", updateScale);
      window.removeEventListener("orientationchange", updateScale);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener("resize", updateScale);
      }
    };
  }, []);

  useEffect(() => {
    setRoute("home");
    save("uldeto.route", "home");
  }, []);

  useEffect(() => save("uldeto.route", route), [route]);

  return (
    <div className="u-viewport" style={{ "--app-scale": appScale }}>
      <div className="u-scale">
        <div className="u-app">
          {route === "home" && (
            <Home
              onGoColor={() => setRoute("color")}
              onGoGrid={() => setRoute("grid")}
              onGoType={() => {
                setTypeView("phone");
                setRoute("type");
              }}
              onGoTextureArchive={() => setRoute("textureArchive")}
            />
          )}
          {route === "color" && <ColorPage onHome={() => setRoute("home")} />}
          {route === "grid" && <GridPage onHome={() => setRoute("home")} />}
          {route === "type" && (
            <TypePage
              onHome={() => setRoute("home")}
              onGoTypoGrid={() => {
                setTypeView("gallery");
                setRoute("typoGrid");
              }}
              initialView={typeView}
            />
          )}
          {route === "typoGrid" && (
            <TypoGridPage
              onHome={() => setRoute("home")}
              onBack={() => {
                setTypeView("gallery");
                setRoute("type");
              }}
            />
          )}
          {route === "textureArchive" && (
            <TextureArchivePage onHome={() => setRoute("home")} />
          )}
        </div>
      </div>
    </div>
  );
}
