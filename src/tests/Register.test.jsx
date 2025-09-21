import { render, screen, fireEvent } from "@testing-library/react";
import Register from "../src/components/Register";

test("renders register form", () => {
  render(<Register />);
  expect(screen.getByText(/register/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
});

test("shows success message when passwords match", () => {
  render(<Register />);
  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "test@test.com" } });
  fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: "123456" } });
  fireEvent.change(screen.getByLabelText(/confirm password/i), { target: { value: "123456" } });
  fireEvent.click(screen.getByText(/register/i));
  expect(screen.getByText(/registered successfully/i)).toBeInTheDocument();
});

test("shows error message when passwords do not match", () => {
  render(<Register />);
  fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: "123456" } });
  fireEvent.change(screen.getByLabelText(/confirm password/i), { target: { value: "654321" } });
  fireEvent.click(screen.getByText(/register/i));
  expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();
});
