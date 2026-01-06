const { getGreeting } = require("../../src/greeting");

describe("getGreeting", () => {
  it("retourne le message 'Hello world!' sans nom", () => {
    expect(getGreeting()).toBe("Hello world!");
  });

  it("retourne le message avec le nom fourni", () => {
    expect(getGreeting("Alice")).toBe("Hello world! From Alice");
  });

  it("retourne le message avec un nom vide", () => {
    expect(getGreeting("")).toBe("Hello world! From ");
  });

  it("retourne le message avec un nom contenant des espaces", () => {
    expect(getGreeting("John Doe")).toBe("Hello world! From John Doe");
  });

  it("retourne le message avec un nom contenant des caractères spéciaux", () => {
    expect(getGreeting("Jean-Luc")).toBe("Hello world! From Jean-Luc");
  });

  it("retourne le message avec un nom contenant des chiffres", () => {
    expect(getGreeting("User123")).toBe("Hello world! From User123");
  });
});
