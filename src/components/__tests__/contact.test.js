import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Contact from "../Contact";

test("Should load contact us page", () => {
  render(<Contact />);
  const mainHeading = screen.getByRole("heading", { level: 1 });
  expect(mainHeading).toBeInTheDocument();
});
