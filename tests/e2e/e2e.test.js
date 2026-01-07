const axios = require("axios");
const app = require("../../src/server");
let server;
let baseURL;

beforeAll((done) => {
  server = app.listen(0, () => {
    const { port } = server.address();
    baseURL = `http://127.0.0.1:${port}`;
    done();
  });
});

afterAll((done) => {
  server.close(done);
});

describe("E2E GET /hello", () => {
  it("responds with Hello world", async () => {
    const res = await axios.get(`${baseURL}/hello`);
    expect(res.status).toBe(200);
    expect(res.data).toBe("Hello world!");
  });

  it("responds with Hello world and name from URL parameter", async () => {
    const res = await axios.get(`${baseURL}/hello/Alice`);
    expect(res.status).toBe(200);
    expect(res.data).toBe("Hello world! From Alice");
  });

  it("handles special characters in URL parameter", async () => {
    const res = await axios.get(`${baseURL}/hello/${encodeURIComponent("José-María")}`);
    expect(res.status).toBe(200);
    expect(res.data).toBe("Hello world! From José-María");
  });

  it("handles spaces in URL parameter", async () => {
    const res = await axios.get(`${baseURL}/hello/Alice Smith`);
    expect(res.status).toBe(200);
    expect(res.data).toBe("Hello world! From Alice Smith");
  });

  it("handles numeric parameter", async () => {
    const res = await axios.get(`${baseURL}/hello/999`);
    expect(res.status).toBe(200);
    expect(res.data).toBe("Hello world! From 999");
  });
});

describe("E2E POST /hello", () => {
  it("responds with Hello world when no x-name header", async () => {
    const res = await axios.post(`${baseURL}/hello`);
    expect(res.status).toBe(200);
    expect(res.data).toBe("Hello world!");
  });

  it("responds with Hello world and name from x-name header", async () => {
    const res = await axios.post(`${baseURL}/hello`, null, {
      headers: { "x-name": "Bob" }
    });
    expect(res.status).toBe(200);
    expect(res.data).toBe("Hello world! From Bob");
  });

  it("handles empty x-name header", async () => {
    const res = await axios.post(`${baseURL}/hello`, null, {
      headers: { "x-name": "" }
    });
    expect(res.status).toBe(200);
    expect(res.data).toBe("Hello world!");
  });

  it("handles special characters in x-name header", async () => {
    const res = await axios.post(`${baseURL}/hello`, null, {
      headers: { "x-name": "François" }
    });
    expect(res.status).toBe(200);
    expect(res.data).toBe("Hello world! From François");
  });

  it("handles spaces in x-name header", async () => {
    const res = await axios.post(`${baseURL}/hello`, null, {
      headers: { "x-name": "Bob Smith" }
    });
    expect(res.status).toBe(200);
    expect(res.data).toBe("Hello world! From Bob Smith");
  });
});
