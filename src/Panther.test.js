import { act, fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

afterEach(() => window.history.pushState({}, "", "/"));

test("renders the Panther API page at /panther", () => {
  window.history.pushState({}, "", "/panther");
  render(<App />);

  expect(screen.getByRole("heading", { level: 1, name: /panther api/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /volume tester: production-shaped replay/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /why not just buy an enterprise load-testing tool/i })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: /volume tester solution flow/i })).toBeInTheDocument();
  expect(screen.getAllByText(/built by aspen tree for a financial-services client/i).length).toBeGreaterThan(0);
  expect(document.title).toMatch(/panther api/i);
});

test("a trailing slash still resolves the Panther page", () => {
  window.history.pushState({}, "", "/panther/");
  render(<App />);
  expect(screen.getByRole("heading", { level: 1, name: /panther api/i })).toBeInTheDocument();
});

test("navigating from home to /panther and back works without a reload", () => {
  window.requestAnimationFrame = (cb) => cb();
  render(<App />);

  act(() => {
    fireEvent.click(screen.getByRole("link", { name: "Panther API" }));
  });
  expect(window.location.pathname).toBe("/panther");
  expect(screen.getByRole("heading", { level: 1, name: /panther api/i })).toBeInTheDocument();

  act(() => {
    fireEvent.click(screen.getByRole("link", { name: /aspen tree home/i }));
  });
  expect(window.location.pathname).toBe("/");
  expect(screen.getByRole("heading", { name: /depth across every layer of the stack/i })).toBeInTheDocument();
});

test("home-page section links point back to the home page from /panther", () => {
  window.history.pushState({}, "", "/panther");
  render(<App />);
  expect(screen.getByRole("link", { name: "Capabilities" })).toHaveAttribute("href", "/#capabilities");
});
