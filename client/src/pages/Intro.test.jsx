import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Intro, { hasSeenIntro } from "./Intro.jsx";

beforeEach(() => {
  sessionStorage.clear();
  window.history.replaceState({}, "", "/");
});
afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("original animated StyleCircle welcome", () => {
  it("shows the original GIF and reveals the welcome after 3.7 seconds", () => {
    vi.useFakeTimers();
    const finish = vi.fn();
    const {container} = render(<Intro onFinish={finish}/>);
    expect(screen.getByRole("heading", {name:"From closet chaos to clarity."})).toBeInTheDocument();
    expect(container.querySelector("img")).toHaveAttribute("src", "/illustrations/scenes/closet-girl.gif");
    expect(screen.getByRole("button", {name:/skip intro/i})).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(3700));
    expect(screen.getByRole("heading", {name:"Your wardrobe, your style, your circle."})).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", {name:/enter stylecircle/i}));
    expect(finish).toHaveBeenCalledOnce();
    expect(hasSeenIntro()).toBe(true);
  });
  it("supports skipping and replaying the opening", () => {
    const finish = vi.fn();
    render(<Intro onFinish={finish}/>);
    fireEvent.click(screen.getByRole("button", {name:/skip intro/i}));
    expect(finish).toHaveBeenCalledOnce();
    expect(hasSeenIntro()).toBe(true);
    window.history.replaceState({}, "", "/?replay=1");
    expect(hasSeenIntro()).toBe(false);
  });
  it("respects reduced-motion preferences without loading the GIF", () => {
    vi.stubGlobal("matchMedia", vi.fn(()=>({matches:true})));
    const {container} = render(<Intro onFinish={()=>{}}/>);
    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByRole("button", {name:/enter stylecircle/i})).toBeInTheDocument();
  });
});
