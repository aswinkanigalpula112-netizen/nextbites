import type { Recipe } from "../data/recipes";

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <article className="recipe-card">
      <div className={`recipe-art recipe-art--${recipe.color}`}>
        <span className="recipe-emoji" aria-hidden="true">{recipe.emoji}</span>
        <span className="art-spark art-spark--one" aria-hidden="true">✳</span>
        <span className="art-spark art-spark--two" aria-hidden="true">✦</span>
        <span className="recipe-time">{recipe.minutes} min</span>
      </div>
      <div className="recipe-card__body">
        <p className="recipe-category">{recipe.cuisine}</p>
        <h3>{recipe.title}</h3>
        <p className="recipe-description">{recipe.description}</p>
        <div className="recipe-card__footer">
          <span>Easy to make</span>
          <span className="recipe-arrow" aria-hidden="true">↗</span>
        </div>
      </div>
    </article>
  );
}
