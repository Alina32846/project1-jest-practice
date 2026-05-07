import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import TaskItem from "../src/components/TaskItem";

describe("TaskItem", () => {
  test("заглушка: файл TaskItem.test.js подключен", () => {
    // toBe – проверяет строгое равенство значений
    expect(1).toBe(1);
  });

  test("рендерит текст задачи", () => {
    render(<TaskItem task={{ id: 1, text: "Сделать ДЗ" }} onDelete={jest.fn()} />);

    // toBeInTheDocument – проверяет, что элемент присутствует в DOM
    expect(screen.getByText("Сделать ДЗ")).toBeInTheDocument();
  });

  test("вызывает onDelete при клике на кнопку удаления", () => {
    const onDelete = jest.fn();
    render(<TaskItem task={{ id: 10, text: "Удаляемая задача" }} onDelete={onDelete} />);

    fireEvent.click(screen.getByRole("button", { name: "Удалить" }));

    // toHaveBeenCalledWith – проверяет, что мок-функция вызвана с ожидаемым id
    expect(onDelete).toHaveBeenCalledWith(10);
    // toHaveBeenCalledTimes – проверяет количество вызовов мок-функции
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});
