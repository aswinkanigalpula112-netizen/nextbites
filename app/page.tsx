import { RecipeCard } from "./components/RecipeCard";
import { recipes } from "./data/recipes";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> YOUR EVERYDAY RECIPE CLUB</p>
          <h1>Good food.<br /><span>Good mood.</span></h1>
          <p className="hero-description">
            Little recipes for the moments that make a day. Find something fresh, simple, and really good.
          </p>
          <a className="primary-button" href="#recipes">
            Explore recipes <span aria-hidden="true">↓</span>
          </a>
          <div className="hero-note">
            <span className="avatar-stack" aria-hidden="true"><i>🥑</i><i>🍓</i><i>🥕</i></span>
            <span>Made for real life, one bite at a time.</span>
          </div>
        </div>
        <div className="hero-art" aria-label="A colorful bowl of fresh ingredients">
          <div className="hero-orbit hero-orbit--outer" />
          <div className="hero-orbit hero-orbit--inner" />
          <span className="hero-sun" />
          <span className="hero-food hero-food--main" aria-hidden="true">🥗</span>
          <span className="hero-food hero-food--small" aria-hidden="true">🍓</span>
          <span className="hero-spark hero-spark--a" aria-hidden="true">✳</span>
          <span className="hero-spark hero-spark--b" aria-hidden="true">✦</span>
          <div className="hero-sticker"><span>FRESH<br />IDEAS</span><b>✳</b></div>
          <p className="hero-art-caption">A little joy<br />on your plate</p>
        </div>
      </section>

      <section className="recipe-section" id="recipes">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE GOOD STUFF</p>
            <h2>Fresh from our kitchen<span>.</span></h2>
          </div>
          <p className="section-description">A few feel-good favorites to get you inspired.</p>
        </div>
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>

      <section className="closing-note" id="about">
        <span className="closing-spark" aria-hidden="true">✳</span>
        <p>Cooking should feel like a treat, not a task.</p>
        <span>That’s the NextBites way.</span>
      </section>
    </main>
  );
}
