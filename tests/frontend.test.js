const { isValidColor } = require("../public/js/code.js");

describe("isValidColor (form validation)", () => {
  test("accepts a normal color name", () => {
    expect(isValidColor("Blue")).toBe(true);
  });

  test("rejects empty and whitespace-only input", () => {
    expect(isValidColor("")).toBe(false);
    expect(isValidColor("   ")).toBe(false);
  });

  test("rejects non-string input", () => {
    expect(isValidColor(null)).toBe(false);
    expect(isValidColor(42)).toBe(false);
  });
});