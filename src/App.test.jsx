import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

beforeEach(() => {
  localStorage.clear();
  window.history.pushState({}, "", "/login");
});

test("renderiza campos de correo, contraseña y botón Ingresar en el login", () => {
  render(<App />);
  expect(screen.getByLabelText(/correo/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/contraseña/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /ingresar/i })).toBeInTheDocument();
});

test("muestra mensaje de error al ingresar con contraseña incorrecta", () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText(/correo/i), {
    target: { value: "correo@ejemplo.com" },
  });
  fireEvent.change(screen.getByLabelText(/contraseña/i), {
    target: { value: "000000" },
  });
  fireEvent.click(screen.getByRole("button", { name: /ingresar/i }));

  expect(screen.getByRole("alert")).toBeInTheDocument();
});

test("ingresa al panel principal con contraseña válida 123456", () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText(/correo/i), {
    target: { value: "correo@ejemplo.com" },
  });
  fireEvent.change(screen.getByLabelText(/contraseña/i), {
    target: { value: "123456" },
  });
  fireEvent.click(screen.getByRole("button", { name: /ingresar/i }));

  expect(screen.getByText(/panel principal/i)).toBeInTheDocument();
});