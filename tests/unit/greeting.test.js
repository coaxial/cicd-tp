const { getGreeting } = require("../../src/greeting");

describe("getGreeting", () => {
  it("returns the hello world message", () => {
    expect(getGreeting()).toBe("Hello world!");
  });

  it("returns the hello world message with a name", () => {
    expect(getGreeting("Alice")).toBe("Hello world! From Alice");
  });

  it("returns the hello world message with a name containing spaces", () => {
    expect(getGreeting("Alice Smith")).toBe("Hello world! From Alice Smith");
  });

  it("returns the hello world message with special characters in name", () => {
    expect(getGreeting("José-María")).toBe("Hello world! From José-María");
  });

  it("returns the hello world message with numbers in name", () => {
    expect(getGreeting("User123")).toBe("Hello world! From User123");
  });

  it("returns basic greeting when name is empty string", () => {
    expect(getGreeting("")).toBe("Hello world!");
  });

  it("returns basic greeting when name is null", () => {
    expect(getGreeting(null)).toBe("Hello world!");
  });

  it("returns basic greeting when name is undefined", () => {
    expect(getGreeting(undefined)).toBe("Hello world!");
  });

  it("handles number as name parameter", () => {
    expect(getGreeting(123)).toBe("Hello world! From 123");
  });

  it("handles boolean as name parameter", () => {
    expect(getGreeting(true)).toBe("Hello world! From true");
  });
});
