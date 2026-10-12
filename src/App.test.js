import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the main sections", () => {
  render(<App />);

  expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /depth across every layer of the stack/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /complex systems, delivered with confidence/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /^panther api$/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /triage that turns pressure into progress/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "#contact");
  expect(screen.getByText(/450x/i)).toBeInTheDocument();
  expect(screen.getByText(/multiply the team/i)).toBeInTheDocument();
});

test("credits Panther API to Aspen Tree for a financial-services client", () => {
  render(<App />);
  expect(screen.getAllByText(/built by aspen tree for a financial-services client/i).length).toBeGreaterThan(0);
});
