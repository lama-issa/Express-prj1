import supertest from "supertest";
import app from "../src/index";

const request = supertest(app);

describe("Test endpoint responses", () => {
  it("gets the api endpoint", async () => {
    const response = await request.get(
      "/api/images?filename=fjord&width=200&height=200",
    );
    expect(response.status).toBe(200);
  });

  it("fails when width is missing", async () => {
    const response = await request.get("/api/images?filename=fjord&height=200");
    expect(response.status).toBe(400);
  });

  it("fails with invalid width", async () => {
    const response = await request.get(
      "/api/images?filename=fjord&width=tt&height=200",
    );
    expect(response.status).toBe(400);
  });

  it("fails when image does not existt", async () => {
    const response = await request.get(
      "/api/images?filename=bb&width=200&height=200",
    );
    expect(response.status).toBe(404);
  });
});
