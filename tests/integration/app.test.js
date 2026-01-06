const request = require("supertest");
const app = require("../../src/server");

describe("GET /hello", () => {
  it("should return Hello world without name", async () => {
    const res = await request(app).get("/hello");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world!");
  });

  it("should return Hello world with name", async () => {
    const res = await request(app).get("/hello/Alice");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world! From Alice");
  });

  it("should return Hello world with empty name", async () => {
    const res = await request(app).get("/hello/");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world!");
  });

  it("should return Hello world with name containing spaces", async () => {
    const res = await request(app).get("/hello/John%20Doe");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world! From John Doe");
  });

  it("should return 404 for non-existent routes", async () => {
    const res = await request(app).get("/nonexistent");
    expect(res.statusCode).toBe(404);
  });
});

describe("POST /hello", () => {
  it("should return Hello world without x-name header", async () => {
    const res = await request(app).post("/hello");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world!");
  });

  it("should return Hello world with x-name header", async () => {
    const res = await request(app)
      .post("/hello")
      .set("x-name", "Bob");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world! From Bob");
  });

  it("should return Hello world with empty x-name header", async () => {
    const res = await request(app)
      .post("/hello")
      .set("x-name", "");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world!");
  });

  it("should return Hello world with x-name header containing special characters", async () => {
    const res = await request(app)
      .post("/hello")
      .set("x-name", "Jean-Luc");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world! From Jean-Luc");
  });

  it("should return 404 for non-existent routes", async () => {
    const res = await request(app).post("/nonexistent");
    expect(res.statusCode).toBe(404);
  });
});

describe("Server error handling", () => {
  it("should return 404 for non-existent routes", async () => {
    const res = await request(app).get("/invalid-route");
    expect(res.statusCode).toBe(404);
  });

  it("should handle malformed requests", async () => {
    const res = await request(app)
      .post("/hello")
      .send("invalid json");
    expect(res.statusCode).toBe(200); // Le serveur gère les erreurs mais retourne toujours 200
  });

  it("should handle missing headers", async () => {
    const res = await request(app).post("/hello");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world!");
  });
});
