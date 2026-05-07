import React from "react";
import { render, screen } from "@testing-library/react";
import TaskList from "../src/components/TaskList";

describe("TaskList", () => {
  test("заглушка: файл TaskList.test.js подключен", () => {
    // toBe – проверяет строгое равенство значений
    expect(1).toBe(1);
  });

  test("рендерит список задач", () => {
    const tasks = [
      { id: 1, text: "Первая задача" },
      { id: 2, text: "Вторая задача" },
    ];

    render(<TaskList tasks={tasks} onDelete={jest.fn()} />);

    // toBeInTheDocument – проверяет, что элемент присутствует в DOM
    expect(screen.getByText("Первая задача")).toBeInTheDocument();
    // toBeInTheDocument – проверяет, что элемент присутствует в DOM
    expect(screen.getByText("Вторая задача")).toBeInTheDocument();
  });
});
