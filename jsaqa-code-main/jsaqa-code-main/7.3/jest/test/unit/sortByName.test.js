const sorting = require("../../app");

describe("Books names test suit", () => {
  test("Books names should be sorted in ascending order", () => {
    const input = [
      "Гарри Поттер",
      "Властелин Колец",
      "Волшебник изумрудного города",
    ];

    const expected = [
      "Властелин Колец",
      "Волшебник изумрудного города",
      "Гарри Поттер",
    ];
    const output = sorting.sortByName(input);
    expect(output).toEqual(expected);
  });

  test("Should return empty array for empty input", () => {
    const input = [];
    const expected = [];
    const output = sorting.sortByName(input);
    expect(output).toEqual(expected);
  });

  test("Should handle array with whitespace-only strings", () => {
    const input = ["   ", "  ", "   "];
    const expected = ["  ", "   ", "   "]; // зависит от логики сортировки в app.js
    const output = sorting.sortByName(input);
    expect(output).toEqual(expected);
  });
});