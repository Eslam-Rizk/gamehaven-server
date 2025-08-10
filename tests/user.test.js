import request from "supertest";
import app from "../index.js";

describe("User API's", () => {
  it("should register a new user", async () => {
    //register request
    const response = await request(app)
      .post("/api/v1/auth/register")
      .send({
        name: "John Doe",
        email: "test@example.com",
        password: "111111@Zzz#",
        birthDate: new Date("1990-01-01"), //iso date format
      });

    expect(response.status).toBe(201);
    expect(response.body.data.user).toBeDefined();
    expect(response.body.data.user._id).toBeDefined();
    expect(response.body.data.user.email).toBe("test@example.com");
    expect(response.body.data.user.password).not.toBe("password");
    expect(response.body.data.user.birthDate).toBe("1990-01-01T00:00:00.000Z");
    expect(response.body.data.user.createdAt).toBeDefined();
    expect(response.body.data.user.updatedAt).toBeDefined();
  });

  let accessToken;
  it("should get a user", async () => {
    //login request
    const response = await request(app).post("/api/v1/auth/login").send({
      email: "test@example.com",
      password: "111111@Zzz#",
    });

    expect(response.status).toBe(200);
    expect(response.body.data.user).toBeDefined();
    expect(response.body.data.user._id).toBeDefined();
    expect(response.body.data.user.name).toBe("John Doe");
    expect(response.body.data.user.email).toBe("test@example.com");
    expect(response.body.data.user.password).not.toBe("password");
    expect(response.body.data.user.birthDate).toBe("1990-01-01T00:00:00.000Z");
    expect(response.body.data.accessToken).toBeDefined();
    expect(response.body.data.refreshToken).toBeDefined();
    expect(response.body.data.user.createdAt).toBeDefined();
    expect(response.body.data.user.updatedAt).toBeDefined();
    accessToken = response.body.data.accessToken;
  });

  let id;
  it("should get a user", async () => {
    //get request
    const response = await request(app)
      .get("/api/v1/auth/me")
      .set("Authorization", `Bearer ${accessToken}`);

    expect(response.status).toBe(200);
    expect(response.body.data).toBeDefined();
    expect(response.body.data._id).toBeDefined();
    expect(response.body.data.email).toBe("test@example.com");
    expect(response.body.data.password).not.toBe("password");
    expect(response.body.data.birthDate).toBe("1990-01-01T00:00:00.000Z");
    expect(response.body.data.createdAt).toBeDefined();
    expect(response.body.data.updatedAt).toBeDefined();
    id = response.body.data._id;
  });

  it("should update a user", async () => {
    //update request
    const response = await request(app)
      .put(`/api/v1/users/profile/${id}`)
      .set("Authorization", `Bearer ${accessToken}`)
      .send({
        name: "Jane Doe",
        email: "test@example.com",
        password: "111111@Zzz#",
        birthDate: new Date("1990-01-01"), //iso date format
      });

    expect(response.status).toBe(200);
    expect(response.body.data).toBeDefined();
    expect(response.body.data._id).toBeDefined();
    expect(response.body.data.name).toBe("Jane Doe");
    expect(response.body.data.email).toBe("test@example.com");
    expect(response.body.data.password).not.toBe("password");
    expect(response.body.data.birthDate).toBe("1990-01-01T00:00:00.000Z");
    expect(response.body.data.createdAt).toBeDefined();
    expect(response.body.data.updatedAt).toBeDefined();
  });

  it("should delete a user", async () => {
    //delete request
    const response = await request(app)
      .delete(`/api/v1/users/profile/${id}`)
      .set("Authorization", `Bearer ${accessToken}`);

    expect(response.status).toBe(200);
  });
});
