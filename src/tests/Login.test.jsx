import { render, screen, fireEvent } from "@testing-library/react";
import Login from "../src/components/Login";

test("renders login form", () => {
  render(<Login />);
  expect(screen.getByText(/login/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
});

test("shows success message for correct credentials", () => {
  render(<Login />);
  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "test@test.com" } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "123456" } });
  fireEvent.click(screen.getByText(/login/i));
  expect(screen.getByText(/login successful/i)).toBeInTheDocument();
});

test("shows error message for wrong credentials", () => {
  render(<Login />);
  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "wrong@test.com" } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: "000" } });
  fireEvent.click(screen.getByText(/login/i));
  expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument();
});
