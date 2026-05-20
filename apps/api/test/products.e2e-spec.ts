import { INestApplication, ValidationPipe } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { MongooseModule } from "@nestjs/mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import * as request from "supertest";
import { ProductsModule } from "../src/products/products.module";

describe("Products API", () => {
  let app: INestApplication;
  let mongoServer: MongoMemoryServer;
  let createdProductId = "";

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create({
      instance: {
        ip: "127.0.0.1",
      },
    });

    const moduleRef = await Test.createTestingModule({
      imports: [
        MongooseModule.forRoot(mongoServer.getUri()),
        ProductsModule,
      ],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }

    if (mongoServer) {
      await mongoServer.stop();
    }
  });

  it("lists seeded products", async () => {
    const response = await request(app.getHttpServer()).get("/products").expect(200);

    expect(response.body.length).toBeGreaterThan(0);
    expect(response.body[0]).toHaveProperty("name");
  });

  it("creates a product", async () => {
    const payload = {
      name: "Chocolate artesanal",
      description: "Barra de chocolate local",
      category: "snacks",
      price: 4.75,
      initialStock: 12,
      minimumStock: 4,
    };

    const createResponse = await request(app.getHttpServer())
      .post("/products")
      .send(payload)
      .expect(201);

    expect(createResponse.body.name).toBe(payload.name);
    expect(createResponse.body.status).toBe("active");
    createdProductId = createResponse.body._id;

    const listResponse = await request(app.getHttpServer()).get("/products").expect(200);
    expect(listResponse.body.some((product: { name: string }) => product.name === payload.name)).toBe(true);
  });

  it("updates an active product", async () => {
    const response = await request(app.getHttpServer())
      .patch(`/products/${createdProductId}`)
      .send({
        price: 5.25,
        minimumStock: 5,
      })
      .expect(200);

    expect(response.body.price).toBe(5.25);
    expect(response.body.minimumStock).toBe(5);
  });

  it("inactivates a product and filters by status", async () => {
    await request(app.getHttpServer())
      .patch(`/products/${createdProductId}/status`)
      .send({ status: "inactive" })
      .expect(200);

    const activeResponse = await request(app.getHttpServer())
      .get("/products?status=active")
      .expect(200);
    expect(
      activeResponse.body.some((product: { _id: string }) => product._id === createdProductId),
    ).toBe(false);

    const inactiveResponse = await request(app.getHttpServer())
      .get("/products?status=inactive")
      .expect(200);
    expect(
      inactiveResponse.body.some((product: { _id: string }) => product._id === createdProductId),
    ).toBe(true);
  });

  it("rejects editing an inactive product", async () => {
    await request(app.getHttpServer())
      .patch(`/products/${createdProductId}`)
      .send({ name: "No deberia editarse" })
      .expect(400);
  });

  it("reactivates a product", async () => {
    const response = await request(app.getHttpServer())
      .patch(`/products/${createdProductId}/status`)
      .send({ status: "active" })
      .expect(200);

    expect(response.body.status).toBe("active");

    const listResponse = await request(app.getHttpServer())
      .get("/products?status=all")
      .expect(200);
    expect(
      listResponse.body.some(
        (product: { _id: string; status: string }) =>
          product._id === createdProductId && product.status === "active",
      ),
    ).toBe(true);
  });
});
