import { validateEmail } from "./";

describe("validateEmail function", () => {
  it("should return true for valid email", () => {
    expect(validateEmail("test@example.com")).toBe(true);
  });

  it("should return true for email with dot in name", () => {
    expect(validateEmail("test.user@example.com")).toBe(true);
  });

  it("should return false for empty string", () => {
    expect(validateEmail("")).toBe(false);
  });

  it("should return false for string without @", () => {
    expect(validateEmail("testexample.com")).toBe(false);
  });

  it("should return false for string without domain", () => {
    expect(validateEmail("test@")).toBe(false);
  });

  it("should return false for string with spaces", () => {
    expect(validateEmail("test @example.com")).toBe(false);
  });

  it("should return false for string without domain zone", () => {
    expect(validateEmail("test@example")).toBe(false);
  });
});
