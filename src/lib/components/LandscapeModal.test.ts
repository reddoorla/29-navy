import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, fireEvent, cleanup, screen, waitFor } from "@testing-library/svelte";
import LandscapeModal from "./LandscapeModal.svelte";

type Listener = () => void;

// A phone that can be turned: both queries the component asks report coarse +
// landscape, and turn() notifies the listeners the way a real rotation does.
function stubPhone(initiallyLandscape: boolean) {
  let isLandscape = initiallyLandscape;
  const listeners = new Set<Listener>();
  vi.stubGlobal("matchMedia", (query: string) => ({
    get matches() {
      if (query.includes("prefers-reduced-motion")) return true;
      if (query.includes("orientation: landscape")) return isLandscape;
      return query.includes("pointer: coarse");
    },
    media: query,
    addEventListener: (_: string, cb: Listener) => listeners.add(cb),
    removeEventListener: (_: string, cb: Listener) => listeners.delete(cb),
  }));
  return {
    turn(landscape: boolean) {
      isLandscape = landscape;
      listeners.forEach((cb) => cb());
    },
  };
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 50));
const dialog = () => screen.queryByRole("dialog", { name: "Please Switch to Portrait Mode" });
const closeButton = () => screen.getByRole("button", { name: "Close" });

beforeEach(() => {
  sessionStorage.clear();
  // jsdom performs no layout; trapFocus filters on client rects.
  vi.spyOn(Element.prototype, "getClientRects").mockImplementation(function (this: Element) {
    return (this.isConnected ? [{}] : []) as unknown as DOMRectList;
  });
  // Nor does it ship element.animate, which Svelte's transitions call: finish
  // each animation on the next tick so a closing dialog leaves the DOM.
  Element.prototype.animate = function () {
    const animation = { onfinish: null as Listener | null, cancel() {}, currentTime: 0 };
    queueMicrotask(() => animation.onfinish?.());
    return animation as unknown as Animation;
  };
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  Reflect.deleteProperty(Element.prototype, "animate");
  document.body.innerHTML = "";
});

describe("LandscapeModal", () => {
  it("shows the dialog on a phone held sideways, and not upright", async () => {
    const phone = stubPhone(false);
    render(LandscapeModal);
    await settle();
    expect(dialog()).toBeNull();
    phone.turn(true);
    await waitFor(() => expect(dialog()).not.toBeNull());
  });

  it("has a close control with an accessible name, and moves focus to it", async () => {
    stubPhone(true);
    render(LandscapeModal);
    await waitFor(() => expect(document.activeElement).toBe(closeButton()));
  });

  it("closes from the close control", async () => {
    stubPhone(true);
    render(LandscapeModal);
    await waitFor(() => expect(dialog()).not.toBeNull());
    await fireEvent.click(closeButton());
    await waitFor(() => expect(dialog()).toBeNull());
  });

  it("closes on Escape", async () => {
    stubPhone(true);
    render(LandscapeModal);
    await waitFor(() => expect(document.activeElement).toBe(closeButton()));
    await fireEvent.keyDown(document.activeElement!, { key: "Escape" });
    await waitFor(() => expect(dialog()).toBeNull());
  });

  it("stays dismissed when the phone is turned again", async () => {
    const phone = stubPhone(true);
    render(LandscapeModal);
    await waitFor(() => expect(dialog()).not.toBeNull());
    await fireEvent.click(closeButton());
    await waitFor(() => expect(dialog()).toBeNull());
    phone.turn(false);
    await settle();
    phone.turn(true);
    await settle();
    expect(dialog()).toBeNull();
  });

  it("stays dismissed on a fresh load in the same visit", async () => {
    stubPhone(true);
    const first = render(LandscapeModal);
    await waitFor(() => expect(dialog()).not.toBeNull());
    await fireEvent.click(closeButton());
    first.unmount();
    render(LandscapeModal);
    await settle();
    expect(dialog()).toBeNull();
  });

  it("comes back on the next turn when it was not dismissed", async () => {
    const phone = stubPhone(true);
    render(LandscapeModal);
    await waitFor(() => expect(dialog()).not.toBeNull());
    phone.turn(false);
    await waitFor(() => expect(dialog()).toBeNull());
    phone.turn(true);
    await waitFor(() => expect(dialog()).not.toBeNull());
  });

  it("still shows and closes when the browser blocks storage", async () => {
    const blocked = () => {
      throw new DOMException("denied", "SecurityError");
    };
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(blocked);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(blocked);
    const phone = stubPhone(true);
    render(LandscapeModal);
    await waitFor(() => expect(dialog()).not.toBeNull());
    await fireEvent.click(closeButton());
    await waitFor(() => expect(dialog()).toBeNull());
    phone.turn(false);
    phone.turn(true);
    await settle();
    expect(dialog()).toBeNull();
  });

  it("returns focus to the control that had it", async () => {
    const link = document.createElement("a");
    link.href = "/";
    document.body.append(link);
    link.focus();
    stubPhone(true);
    render(LandscapeModal);
    await waitFor(() => expect(document.activeElement).toBe(closeButton()));
    await fireEvent.click(closeButton());
    await waitFor(() => expect(document.activeElement).toBe(link));
  });

  it("sends focus to the main content when nothing had it", async () => {
    const main = document.createElement("main");
    main.id = "main-content";
    main.tabIndex = -1;
    document.body.append(main);
    stubPhone(true);
    render(LandscapeModal);
    await waitFor(() => expect(document.activeElement).toBe(closeButton()));
    await fireEvent.click(closeButton());
    await waitFor(() => expect(document.activeElement).toBe(main));
  });
});
