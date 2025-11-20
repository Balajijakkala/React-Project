export default function RecipeCard(data) {
  return (
    <div className="container">
      <header className="recipe-header">
        <h2>{data.recipeName}</h2>
        <p>{data.time}</p>
      </header>
      <section className="recipe-details">
        <div>
          <p>{data.serving}</p>
          <p>{data.difficulty}</p>
          <p>{data.type}</p>
        </div>
        <img className="foodImg" src={data.img} alt="" />
      </section>
      <footer className="recipe-footer">
        <small>{data.owner}</small>
      </footer>
    </div>
  );
}
