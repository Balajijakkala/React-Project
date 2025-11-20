import { createRoot } from "react-dom/client";
import RecipeCard from "./recipe";
const root = createRoot(document.getElementById("root"));
root.render(
  <>
    <header className="mainHead">RECIPE MENU CARD</header>
    <div className="mainContainer">
      <RecipeCard
        recipeName="Masala Chai"
        time="Prep Time: 5min | Cook Time: 10min"
        serving="Serves: 2 people"
        difficulty="Difficulty : Easy"
        type="Type : Beverage"
        owner="Traditional Balaji Tea Recipe since 1998"
        img="https://media.istockphoto.com/id/1482828620/photo/clay-tea-cup-being-hold-in-the-hand.jpg?s=612x612&w=0&k=20&c=zULj4iZBUdV4TjzeYQLBr3QGD_1lPRuGtnD1i57p-A8="
      />
      <RecipeCard
        recipeName="Dosa"
        time="Prep Time: 20min | Cook Time: 5min"
        serving="Serves: 10 people"
        difficulty="Difficulty : Moderate"
        type="Type : Breakfast"
        owner="Traditional Balaji Breakfast Recipe since 1998"
        img="https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
      />
      <RecipeCard
        recipeName="Idly"
        time="Prep Time: 30min | Cook Time: 10min"
        serving="Serves: 20 people"
        difficulty="Difficulty : Moderate"
        type="Type : Breakfast"
        owner="Traditional Balaji Breakfast Recipe since 1998"
        img="https://cdn.pixabay.com/photo/2017/06/16/11/38/breakfast-2408818_1280.jpg"
      />
      <RecipeCard
        recipeName="Roti Curry"
        time="Prep Time: 30min | Cook Time: 15min"
        serving="Serves: 30 people"
        difficulty="Difficulty : Moderate"
        type="Type : Dinner"
        owner="Traditional Balaji Dinner Recipe since 1998"
        img="https://media.istockphoto.com/id/968309596/photo/indian-food-or-indian-curry-in-a-copper-brass-serving-bowl-with-bread-or-roti.jpg?s=612x612&w=0&k=20&c=rl0JYh33uiM0LI9Op_s0Twzw0a9fqWblvbkWQUrjibo="
      />
      <RecipeCard
        recipeName="Biryani"
        time="Prep Time: 60min | Cook Time: 45min"
        serving="Serves: 40 people"
        difficulty="Difficulty : Hard"
        type="Type : Lunch"
        owner="Traditional Balaji Lunch Recipe since 1998"
        img="https://www.thehosteller.com/_next/image/?url=https%3A%2F%2Fstatic.thehosteller.com%2Fhostel%2Fimages%2Fimage.jpg%2Fimage-1744199226259.jpg&w=2048&q=75"
      />
      <RecipeCard
        recipeName="Chicken Fried Rice"
        time="Prep Time: 30min | Cook Time: 5min"
        serving="Serves: 15 people"
        difficulty="Difficulty : Moderate"
        type="Type : Lunch/Dinner"
        owner="Traditional Balaji Lunch/Dinner Recipe since 1998"
        img="https://www.kitchensanctuary.com/wp-content/uploads/2020/04/Chicken-Fried-Rice-square-FS-.jpg"
      />
      <RecipeCard
        recipeName="Ice Cream"
        time="Prep Time: 35min | Cook Time: 10min"
        serving="Serves: 25 people"
        difficulty="Difficulty : Moderate"
        type="Type : Dessert"
        owner="Traditional Balaji Dessert Recipe since 1998"
        img="https://media.gettyimages.com/id/936205852/photo/chocolate-ice-cream-in-a-glass-cup.jpg?s=612x612&w=gi&k=20&c=gRcNelgYaoxtuMxHztlQyWrOduS2Qx5J8nHQylUq4lY="
      />
      <RecipeCard
        recipeName="Donut"
        time="Prep Time: 20min | Cook Time: 5min"
        serving="Serves: 20 people"
        difficulty="Difficulty : Moderate"
        type="Type : Dessert"
        owner="Traditional Balaji Dessert Recipe since 1998"
        img="https://images.pexels.com/photos/4686960/pexels-photo-4686960.jpeg?cs=srgb&dl=pexels-cottonbro-4686960.jpg&fm=jpg"
      />
    </div>
  </>
);
