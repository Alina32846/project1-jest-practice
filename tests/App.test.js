import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "../src/App";

describe("App", () => {
  test("заглушка: файл App.test.js подключен", () => {
    // toBe – проверяет строгое равенство значений
    expect(1).toBe(1);
  });

  test("добавляет новую задачу и отображает её в списке", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("task-input"), {
      target: { value: "Новая задача из App" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Добавить" }));

    // toBeInTheDocument – проверяет, что новая задача появилась в DOM
    expect(screen.getByText("Новая задача из App")).toBeInTheDocument();
  });

  test("удаляет запись при клике на кнопку удаления", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText("task-input"), {
      target: { value: "Задача для удаления" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Добавить" }));
    fireEvent.click(screen.getByRole("button", { name: "Удалить" }));

    // not.toBeInTheDocument – проверяет, что элемент отсутствует в DOM после удаления
    expect(screen.queryByText("Задача для удаления")).not.toBeInTheDocument();
  });
});
