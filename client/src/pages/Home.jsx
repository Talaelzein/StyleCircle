import { Link } from "react-router-dom";
import CategoryCard from "../components/wardrobe/CategoryCard.jsx";
import { closetCategories } from "../data/categories.js";
import useClosetData from "../hooks/useClosetData.js";

const actions = [
  { to:"/outfits", title:"Create a look", desc:"Put your own pieces together.", symbol:"✦", theme:"sand" },
  { to:"/suggestions", title:"Mix & Match", desc:"Discover new ways to wear your clothes.", symbol:"↗", theme:"linen" },
  { to:"/fitchecks", title:"Ask your circle", desc:"Let your friends vote on two looks.", symbol:"♡", theme:"taupe" },
  { to:"/planner", title:"Plan your week", desc:"Know what you're wearing next.", symbol:"▦", theme:"cream" },
];
const extras = [
  ["/packing", "Packing lists", "Travel with the right pieces"],
  ["/wishlist", "Wishlist", "Keep future finds in one place"],
  ["/moodboards", "Moodboards", "Collect the looks you love"],
  ["/insights", "Wardrobe insights", "Make more of what you own"],
];
export default function Home({ user, token }) {
  const {clothes,outfits,error,loading} = useClosetData(token);
  const count = (value) => loading || error ? "—" : value;
  return (
    <main className="editorial-page sc-home">
      <section className="sc-welcome"><div><p className="sc-kicker">YOUR STYLE SPACE</p><h1>Hey, {user?.username || "there"}<span>.</span></h1><p>Make something great out of what you already own.</p></div><Link className="sc-small-link" to="/planner">My planner <span aria-hidden="true">↗</span></Link></section>
      <section className="sc-dashboard-hero">
        <div className="sc-hero-copy"><p className="sc-kicker">THE DIGITAL CLOSET</p><h2>Dress like<br/> <em>yourself.</em></h2><p>Every piece. Every possibility. All in one place.</p><Link className="sc-hero-button" to="/wardrobe">Explore my closet <span aria-hidden="true">↗</span></Link></div>
        <div className="sc-hero-art"><img src="/illustrations/scenes/home-wardrobe.webp" alt="Colorful illustrated wardrobe with clothing, bags and accessories" /></div>
      </section>
      <section className="sc-stats" aria-label="Your wardrobe overview" aria-busy={loading}><Link to="/wardrobe"><strong>{count(clothes.length)}</strong><span>Closet pieces</span><span aria-hidden="true">↗</span></Link><Link to="/outfits"><strong>{count(outfits.length)}</strong><span>Saved outfits</span><span aria-hidden="true">↗</span></Link><Link to="/insights"><strong>{count(clothes.filter(c=>c.favorite).length)}</strong><span>Favorites</span><span aria-hidden="true">↗</span></Link>{error && <p role="status" className="sc-stat-error">Wardrobe totals are temporarily unavailable.</p>}</section>
      <section className="sc-section" aria-labelledby="today-heading"><div className="sc-section-heading"><h2 id="today-heading">What are we wearing?</h2></div><div className="sc-action-grid">{actions.map(({to,title,desc,symbol,theme})=><Link key={to} to={to} className={`sc-action sc-action--${theme}`}><span className="sc-action-symbol" aria-hidden="true">{symbol}</span><div><h3>{title}</h3><p>{desc}</p></div><span className="sc-action-arrow" aria-hidden="true">↗</span></Link>)}</div></section>
      <section className="sc-section" aria-labelledby="closet-heading"><div className="sc-section-heading"><h2 id="closet-heading">Inside your closet</h2><Link className="sc-small-link" to="/wardrobe">View all ↗</Link></div><div className="home-category-strip">{closetCategories.slice(0,4).map(category=><CategoryCard key={category.key} category={category} compact count={loading||error?undefined:clothes.filter(c=>c.category===category.key).length}/>)}</div></section>
      <section className="sc-studio-feature"><div><p className="sc-kicker">AI STYLE STUDIO</p><h2>Try it on.<br/><em>Make it yours.</em></h2><p>Preview selected pieces on your own photo with AI-assisted styling. An inspiration tool, not a guarantee of fit.</p><Link className="sc-hero-button" to="/fitting-room">Open the studio ↗</Link></div><img src="/illustrations/categories/dresses.webp" alt="Illustrated fashion dresses" loading="lazy"/></section>
      <section className="sc-section" aria-labelledby="tools-heading"><div className="sc-section-heading"><h2 id="tools-heading">More ways to style</h2></div><div className="sc-extra-grid">{extras.map(([to,title,desc])=><Link to={to} key={to}><div><h3>{title}</h3><p>{desc}</p></div><span aria-hidden="true">↗</span></Link>)}</div></section>
      <a href="/?replay=1" className="intro-replay-link">↺ Replay opening animation</a>
    </main>
  );
}
