const request = require("supertest");
const app = require("../../src/server");

describe("GET /hello", () => {
  it("should return Hello world", async () => {
    const res = await request(app).get("/hello");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world!");
  });

  it("should return Hello world with name from URL parameter", async () => {
    const res = await request(app).get("/hello/Alice");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world! From Alice");
  });

  it("should handle name with spaces in URL", async () => {
    const res = await request(app).get("/hello/Alice%20Smith");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world! From Alice Smith");
  });

  it("should handle special characters in URL parameter", async () => {
    const res = await request(app).get("/hello/" + encodeURIComponent("José-María"));
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world! From José-María");
  });

  it("should handle numbers in URL parameter", async () => {
    const res = await request(app).get("/hello/123");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world! From 123");
  });
});

describe("POST /hello", () => {
  it("should return Hello world when no x-name header provided", async () => {
    const res = await request(app).post("/hello");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world!");
  });

  it("should return Hello world with name from x-name header", async () => {
    const res = await request(app)
      .post("/hello")
      .set("x-name", "Bob");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world! From Bob");
  });

  it("should handle empty x-name header", async () => {
    const res = await request(app)
      .post("/hello")
      .set("x-name", "");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world!");
  });

  it("should handle name with spaces in x-name header", async () => {
    const res = await request(app)
      .post("/hello")
      .set("x-name", "Bob Smith");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world! From Bob Smith");
  });

  it("should handle special characters in x-name header", async () => {
    const res = await request(app)
      .post("/hello")
      .set("x-name", "François");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello world! From François");
  });
});
