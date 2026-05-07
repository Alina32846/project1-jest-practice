import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import TaskInput from "../src/components/TaskInput";

describe("TaskInput", () => {
  test("заглушка: файл TaskInput.test.js подключен", () => {
    // toBe – проверяет строгое равенство значений
    expect(1).toBe(1);
  });

  test("рендерит input и кнопку", () => {
    render(<TaskInput onAddTask={jest.fn()} />);

    // toBeInTheDocument – проверяет, что элемент присутствует в DOM
    expect(screen.getByLabelText("task-input")).toBeInTheDocument();
    // toBeInTheDocument – проверяет, что элемент присутствует в DOM
    expect(screen.getByRole("button", { name: "Добавить" })).toBeInTheDocument();
  });

  test("изменяет значение input при вводе текста", () => {
    render(<TaskInput onAddTask={jest.fn()} />);
    const input = screen.getByLabelText("task-input");

    fireEvent.change(input, { target: { value: "Новая задача" } });

    // toHaveValue – проверяет текущее значение поля ввода
    expect(input).toHaveValue("Новая задача");
  });

  test("вызывает onAddTask при клике на кнопку", () => {
    const onAddTask = jest.fn();
    render(<TaskInput onAddTask={onAddTask} />);

    const input = screen.getByLabelText("task-input");
    fireEvent.change(input, { target: { value: "Купить молоко" } });
    fireEvent.click(screen.getByRole("button", { name: "Добавить" }));

    // toHaveBeenCalledWith – проверяет, что мок-функция вызвана с конкретным аргументом
    expect(onAddTask).toHaveBeenCalledWith("Купить молоко");
    // toHaveBeenCalledTimes – проверяет точное количество вызовов мок-функции
    expect(onAddTask).toHaveBeenCalledTimes(1);
  });
});
