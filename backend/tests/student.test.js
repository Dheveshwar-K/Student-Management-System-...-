import { jest } from "@jest/globals";
import request from "supertest";
import { connectTestDB, clearTestDB, closeTestDB } from "./setup.js";

// 1. Register the mock BEFORE importing app.js
jest.unstable_mockModule("sanitize-html", () => ({
  default: (dirty) => (typeof dirty === "string" ? dirty.replace(/<[^>]*>?/gm, "") : dirty),
}));

// 2. Dynamically import app AFTER the mock is in place
const { default: app } = await import("../app.js");

// Runs before all tests
beforeAll(async () => {
  await connectTestDB();
}, 60000);

// Clear collections before each test for isolation
beforeEach(async () => {
  await clearTestDB();
});

// Runs after all tests
afterAll(async () => {
  await closeTestDB();
}, 30000);

describe("Student API Testing", () => {
  // test case 1
  test("GET students", async () => {
    const response = await request(app).get("/api/students");
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  // test case 2
  test("POST student", async () => {
    const newStudent = {
      name: "ViswaMahesh",
      email: `viswamahesh_${Date.now()}@gmail.com`,
      department: "CSE",
      age: 22,
      password: "password123",
      imageUrl: "https://example.com/image.jpg",
      imagePublicId: "image123"
    };
    const response = await request(app)
      .post("/api/students")
      .send(newStudent);

    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe("Student created successfully");
    expect(response.body.student?._id).toBeDefined();
  });

  // test case 3
  test("PUT student", async () => {
    const newStudent = {
      name: "Prabhu",
      email: `prabhu_${Date.now()}@gmail.com`,
      department: "CSE",
      age: 22,
      password: "password123",
      imageUrl: "https://example.com/image.jpg",
      imagePublicId: "image123"
    };
    const response = await request(app)
      .post("/api/students")
      .send(newStudent);

    expect(response.statusCode).toBe(201);
    const studentId = response.body.student._id;

    const updatedStudent = {
      name: "nam",
      email: `nam_${Date.now()}@gmail.com`,
      department: "ECE",
      age: 22,
      password: "password123",
      imageUrl: "https://example.com/image.jpg",
      imagePublicId: "image123"
    };
    const updateResponse = await request(app)
      .put(`/api/students/${studentId}`)
      .send(updatedStudent);

    expect(updateResponse.statusCode).toBe(200);
    expect(updateResponse.body.name).toBe("nam");
    expect(updateResponse.body.department).toBe("ECE");
  });

  // test case 4
  test("DELETE student", async () => {
    const newStudent = {
      name: "Thiano",
      email: `thiano_${Date.now()}@gmail.com`,
      department: "CSE",
      age: 22,
      password: "password123",
      imageUrl: "https://example.com/image.jpg",
      imagePublicId: "image123"
    };

    // 1. Create a student first to get its _id
    const createResponse = await request(app)
      .post("/api/students")
      .send(newStudent);

    expect(createResponse.statusCode).toBe(201);
    const studentId = createResponse.body.student._id;

    // 2. Send DELETE request for that student
    const deleteResponse = await request(app)
      .delete(`/api/students/${studentId}`);

    expect(deleteResponse.statusCode).toBe(200);
    expect(deleteResponse.body.message).toBe("Deleted successfully");

    // 3. Verify the student no longer exists in the DB
    const getResponse = await request(app)
      .get(`/api/students/${studentId}`);

    expect(getResponse.statusCode).toBe(404);
  });
});