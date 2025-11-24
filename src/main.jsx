import { createRoot } from "react-dom/client";
import { useState } from "react";
import RecipeCard from "./recipe";
import recipies from "./components/data";
const root = createRoot(document.getElementById("root"));
root.render(
  <>
    <header className="mainHead">RECIPE MENU CARD</header>
    <div className="mainContainer">
      {recipies.map((item, id) => (
        <RecipeCard item={item} id={id} />
      ))}
    </div>
  </>
);
