import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const primary = [
  { to:"/home", label:"Home", icon:"⌂" },
  { to:"/wardrobe", label:"Closet", icon:"▤" },
  { to:"/outfits", label:"Outfits", icon:"◇" },
  { to:"/fitchecks", label:"FitCheck", icon:"♡" },
];
const tools = [
  { to:"/suggestions", label:"Mix & Match", desc:"Discover outfit combinations" },
  { to:"/fitting-room", label:"AI Style Studio", desc:"Preview your looks" },
  { to:"/planner", label:"Planner", desc:"Plan what to wear" },
  { to:"/packing", label:"Packing", desc:"Build a travel wardrobe" },
  { to:"/wishlist", label:"Wishlist", desc:"Keep track of future finds" },
  { to:"/moodboards", label:"Moodboards", desc:"Save your inspiration" },
  { to:"/insights", label:"Insights", desc:"Understand your wardrobe" },
];

export default function AppHeader({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const menu = useRef(null);
  const toggle = useRef(null);
  const moreActive = tools.some(({to}) => location.pathname.startsWith(to));
  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    if (!open) return;
    function dismiss(e) { if (!menu.current?.contains(e.target)) setOpen(false); }
    function keyboard(e) { if(e.key === "Escape") { setOpen(false); toggle.current?.focus(); } }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", keyboard);
    return () => { document.removeEventListener("pointerdown", dismiss); document.removeEventListener("keydown", keyboard); };
  }, [open]);
  return (
    <header className="site-header sc-header">
      <div className="site-header__inner sc-header-inner">
        <Link to="/home" className="site-logo sc-logo" aria-label="StyleCircle home">Style<span>Circle</span><span className="sc-logo-dot" aria-hidden="true">.</span></Link>
        <nav className="sc-navigation" aria-label="Main navigation">
          {primary.map(({to,label,icon}) => <NavLink key={to} to={to} className={({isActive}) => `sc-tab ${isActive ? "is-active" : ""}`}><span className="sc-tab-icon" aria-hidden="true">{icon}</span><span>{label}</span></NavLink>)}
          <div className="sc-more" ref={menu}>
            <button ref={toggle} type="button" className={`sc-tab sc-more-toggle ${moreActive ? "is-active" : ""}`} aria-expanded={open} aria-controls="sc-more-panel" onClick={()=>setOpen(v=>!v)}><span className="sc-tab-icon" aria-hidden="true">···</span><span>More</span></button>
            {open && <div id="sc-more-panel" className="sc-more-panel"><h2>Your tools</h2><div className="sc-tool-links">{tools.map(({to,label,desc})=><NavLink key={to} to={to} onClick={()=>setOpen(false)}><strong>{label}</strong><small>{desc}</small></NavLink>)}</div><div className="sc-menu-account"><span>{user?.username || "My account"}</span><button type="button" onClick={onLogout}>Log out</button></div></div>}
          </div>
        </nav>
        <div className="sc-header-user"><span className="user-pill__avatar" aria-hidden="true">{(user?.username || "S").charAt(0).toUpperCase()}</span><span className="user-pill__name">{user?.username || "My account"}</span><button type="button" className="text-button logout-button" onClick={onLogout}>Log out</button></div>
      </div>
    </header>
  );
}
