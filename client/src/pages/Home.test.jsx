import { render,screen,within,cleanup } from "@testing-library/react";
import { afterEach,describe,it,expect,vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home.jsx";
afterEach(()=>{cleanup();vi.unstubAllGlobals()});
describe("StyleCircle 2.0 dashboard",()=>{
 it("loads real account totals and links every main feature",async()=>{
  vi.stubGlobal("fetch",vi.fn(async url=>({ok:true,json:async()=>url.endsWith("/clothing-items")?{items:[{category:"top",favorite:true},{category:"dress"}]}:{outfits:[{name:"A look"}]}})));
  render(<MemoryRouter><Home user={{username:"Tala"}} token="test-token"/></MemoryRouter>);
  const overview=screen.getByRole("region",{name:"Your wardrobe overview"});
  expect(within(overview).getByText("Closet pieces").parentElement).toHaveTextContent("—");
  expect(await within(overview).findByText("2")).toBeInTheDocument();
  expect(within(overview).getAllByText("1")).toHaveLength(2);
  for(const path of ["/wardrobe","/outfits","/suggestions","/fitchecks","/planner","/packing","/wishlist","/moodboards","/insights","/fitting-room"]){
    expect(document.querySelector('a[href="'+path+'"]')).not.toBeNull();
  }
 });
 it("shows unavailable rather than fake zero totals on failure",async()=>{
  vi.stubGlobal("fetch",vi.fn(async()=>({ok:false,status:503,json:async()=>({error:"Offline"})})));
  render(<MemoryRouter><Home user={{username:"Tala"}} token="test-token"/></MemoryRouter>);
  expect(await screen.findByText("Wardrobe totals are temporarily unavailable.")).toBeInTheDocument();
  expect(within(screen.getByRole("region",{name:"Your wardrobe overview"})).getAllByText("—")).toHaveLength(3);
 });
});
