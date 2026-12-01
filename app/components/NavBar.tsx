import Link from "next/link";

export function NavBar() {
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand" href="/" aria-label="NextBites home">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>next<span className="brand-accent">bites</span></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link className="nav-link nav-link--active" href="/">Home</Link>
          <Link className="nav-link" href="/#recipes">Recipes</Link>
          <Link className="nav-link" href="/#about">About</Link>
        </nav>
        <Link className="nav-cta" href="/#recipes">
          Find a recipe <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
