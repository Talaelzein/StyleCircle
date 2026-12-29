import { Link } from "react-router-dom";

const INTRO_KEY = "stylecircle_intro_seen";
export function hasSeenIntro() { return new URLSearchParams(window.location.search).get("replay") !== "1" && sessionStorage.getItem(INTRO_KEY) === "yes"; }
export function resetIntro() { sessionStorage.removeItem(INTRO_KEY); }
export default function Intro({ onFinish }) {
  function finish() { sessionStorage.setItem(INTRO_KEY, "yes"); onFinish(); }
  return <main className="sc-intro"><div className="sc-intro-top"><span className="sc-logo">Style<span>Circle</span>.</span><Link to="/login" onClick={finish}>Log in ↗</Link></div><section className="sc-intro-main"><div className="sc-intro-copy"><p className="sc-kicker">YOUR WARDROBE. YOUR RULES.</p><h1>Find your<br/><em>own style.</em></h1><p>Organize the pieces you love, discover new looks and share outfits with your circle.</p><button className="sc-hero-button" onClick={finish}>Get started <span aria-hidden="true">↗</span></button><Link to="/signup" onClick={finish} className="sc-intro-signup">Create an account</Link></div><div className="sc-intro-image"><img src="/illustrations/scenes/home-wardrobe.webp" alt="Illustration of a colorful personal wardrobe"/></div></section></main>;
}
