import { useState } from "react";
export default function RecipeCard(data) {
  const [like, likeButton] = useState(0);
  const [dislike, dislikeButton] = useState(0);
  return (
    <div className="container">
      <header className="recipe-header">
        <button className="btn" onClick={() => likeButton(like + 1)}>
          {like}👍
        </button>
        <button className="btn2" onClick={() => dislikeButton(dislike + 1)}>
          {dislike}👎
        </button>
        <h2>{data.item.recipeName}</h2>
        <p>{data.item.time}</p>
      </header>
      <section className="recipe-details">
        <div>
          <p>{data.item.serving}</p>
          <p>{data.item.difficulty}</p>
          <p>{data.item.type}</p>
        </div>
        <img className="foodImg" src={data.item.img} alt="" />
      </section>
      <footer className="recipe-footer">
        <small>{data.item.owner}</small>
      </footer>
    </div>
  );
}
