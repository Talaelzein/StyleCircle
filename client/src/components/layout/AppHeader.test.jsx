import { render,screen,fireEvent,cleanup } from "@testing-library/react";
import { afterEach,describe,it,expect,vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import AppHeader from "./AppHeader.jsx";
afterEach(cleanup);
describe("StyleCircle 2.0 navigation",()=>{
 it("exposes all secondary tools and closes the menu with Escape",()=>{
  render(<MemoryRouter initialEntries={["/wardrobe"]}><AppHeader user={{username:"Tala"}} onLogout={()=>{}}/></MemoryRouter>);
  expect(screen.getByRole("link",{name:"Closet"})).toHaveAttribute("aria-current","page");
  const button=screen.getByRole("button",{name:"More"});
  fireEvent.click(button);
  expect(button).toHaveAttribute("aria-expanded","true");
  for(const label of ["Mix & Match","AI Style Studio","Planner","Packing","Wishlist","Moodboards","Insights"]) expect(screen.getByRole("link",{name:new RegExp(label)})).toBeInTheDocument();
  fireEvent.keyDown(document,{key:"Escape"});
  expect(button).toHaveAttribute("aria-expanded","false");
  expect(button).toHaveFocus();
 });
 it("closes after navigation and preserves account logout",()=>{
  const logout=vi.fn();
  render(<MemoryRouter><AppHeader user={{username:"Tala"}} onLogout={logout}/></MemoryRouter>);
  fireEvent.click(screen.getByRole("button",{name:"More"}));
  fireEvent.click(screen.getByRole("link",{name:/AI Style Studio/}));
  expect(screen.getByRole("button",{name:"More"})).toHaveAttribute("aria-expanded","false");
  fireEvent.click(screen.getByRole("button",{name:"Log out"}));
  expect(logout).toHaveBeenCalledOnce();
 });
});
