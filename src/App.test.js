import { render, screen } from "@testing-library/react";
import App from "./App";
import { PageProvider } from "./context/PageContext";

test("renders page builder shell", () => {
  render(
    <PageProvider>
      <App />
    </PageProvider>
  );
  expect(screen.getByText("Page Builder")).toBeInTheDocument();
  expect(screen.getByText("Your page")).toBeInTheDocument();
});
