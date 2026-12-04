import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

test("renders navigation links", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  expect(screen.getAllByText(/about/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/contact/i).length).toBeGreaterThan(0);
});

test("unknown routes render the not-found page", () => {
  render(
    <MemoryRouter initialEntries={["/no-such-page"]}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByText(/page not found/i)).toBeInTheDocument();
});
