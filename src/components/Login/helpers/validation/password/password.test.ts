import { validatePassword } from "./";

describe("validatePassword function", () => {
  it("should return true for password of 8 digits", () => {
    expect(validatePassword("12345678")).toBe(true);
  });

  it("should return true for password longer than 8 digits", () => {
    expect(validatePassword("1234567890")).toBe(true);
  });

  it("should return false for empty string", () => {
    expect(validatePassword("")).toBe(false);
  });

  it("should return false for password shorter than 8 digits", () => {
    expect(validatePassword("1234567")).toBe(false);
  });

  it("should return false for password with letters", () => {
    expect(validatePassword("1234567a")).toBe(false);
  });

  it("should return false for password with special characters", () => {
    expect(validatePassword("1234567!")).toBe(false);
  });

  it("should return false for password with spaces", () => {
    expect(validatePassword("1234 5678")).toBe(false);
  });
});
