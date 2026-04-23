const client = require("../helpers/client");

describe("Petstore API negatiivsed ja edge case testid", () => {
  it("POST /pet — aktsepteerib peti ilma nimeta ja tagastab 200", async () => {
    const res = await client.post("/pet", {
      id: 1234567,
      // name puudub
      status: "available",
      photoUrls: ["https://example.com/cat.jpg"],
    });
    expect(res.status).toBe(200);
    expect(res.data.id).toBe(1234567);
  });

  it("POST /pet — aktsepteerib peti ilma photoUrls ja tagastab 200", async () => {
    const res = await client.post("/pet", {
      id: 1234568,
      name: "Cat",
      status: "available",
      // photoUrls puudub
    });
    expect(res.status).toBe(200);
    expect(res.data.id).toBe(1234568);
  });

  it("DELETE /pet/:id — olematu ID kustutamine", async () => {
    const res = await client.delete("/pet/999999999");
    expect([404, 400]).toContain(res.status);
  });

  it("GET /pet/:id — olematu ID pärimine", async () => {
    const res = await client.get("/pet/999999999");
    expect(res.status).toBe(404);
  });

  it("POST /pet — väga pikk nimi", async () => {
    const longName = "A".repeat(300);
    const res = await client.post("/pet", {
      id: 1234569,
      name: longName,
      status: "available",
      photoUrls: ["https://example.com/long.jpg"],
    });
    // Ootame kas API lubab või annab vea (vajadusel muuda vastavalt API käitumisele)
    expect([200, 400, 413]).toContain(res.status);
  });
});
