import { INestApplication, ValidationPipe } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { MongooseModule } from "@nestjs/mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import * as request from "supertest";
import { ProductsModule } from "../src/products/products.module";
import { SalesModule } from "../src/sales/sales.module";

describe("Sales API", () => {
  let app: INestApplication;
  let mongoServer: MongoMemoryServer;
  let activeProductId = "";
  let inactiveProductId = "";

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
        SalesModule,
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

    const productsResponse = await request(app.getHttpServer()).get("/products?status=all");
    activeProductId = productsResponse.body.find(
      (product: { status: string }) => product.status === "active",
    )._id;

    const inactiveCreateResponse = await request(app.getHttpServer())
      .post("/products")
      .send({
        name: "Producto sin ventas",
        description: "Solo para validar regla de ventas",
        category: "tests",
        price: 4.4,
        initialStock: 5,
        minimumStock: 1,
      })
      .expect(201);
    inactiveProductId = inactiveCreateResponse.body._id;

    await request(app.getHttpServer())
      .patch(`/products/${inactiveProductId}/status`)
      .send({ status: "inactive" })
      .expect(200);
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }

    if (mongoServer) {
      await mongoServer.stop();
    }
  });

  it("creates a valid sale, freezes unit price, and decreases current stock", async () => {
    const beforeProduct = await request(app.getHttpServer())
      .get(`/products/${activeProductId}`)
      .expect(200);

    const quantity = 2;
    const createResponse = await request(app.getHttpServer())
      .post("/sales")
      .send({
        productId: activeProductId,
        quantity,
      })
      .expect(201);

    expect(createResponse.body.product._id).toBe(activeProductId);
    expect(createResponse.body.quantity).toBe(quantity);
    expect(createResponse.body.unitPrice).toBe(beforeProduct.body.price);
    expect(createResponse.body.total).toBe(
      Number((beforeProduct.body.price * quantity).toFixed(2)),
    );

    const afterProduct = await request(app.getHttpServer())
      .get(`/products/${activeProductId}`)
      .expect(200);

    expect(afterProduct.body.currentStock).toBe(beforeProduct.body.currentStock - quantity);

    await request(app.getHttpServer())
      .patch(`/products/${activeProductId}`)
      .send({
        price: beforeProduct.body.price + 2,
      })
      .expect(200);

    const salesHistory = await request(app.getHttpServer()).get("/sales").expect(200);
    expect(salesHistory.body[0].unitPrice).toBe(beforeProduct.body.price);
    expect(salesHistory.body[0].total).toBe(
      Number((beforeProduct.body.price * quantity).toFixed(2)),
    );
  });

  it("lists sales history newest first with visible financial fields", async () => {
    const response = await request(app.getHttpServer()).get("/sales").expect(200);

    expect(response.body.length).toBeGreaterThanOrEqual(1);
    expect(response.body[0]).toHaveProperty("createdAt");
    expect(response.body[0]).toHaveProperty("quantity");
    expect(response.body[0]).toHaveProperty("unitPrice");
    expect(response.body[0]).toHaveProperty("total");
    expect(response.body[0]).toHaveProperty("product");

    if (response.body.length > 1) {
      expect(new Date(response.body[0].createdAt).getTime()).toBeGreaterThanOrEqual(
        new Date(response.body[1].createdAt).getTime(),
      );
    }
  });

  it("rejects a sale that would leave negative stock and does not persist it", async () => {
    const beforeProduct = await request(app.getHttpServer())
      .get(`/products/${activeProductId}`)
      .expect(200);
    const beforeHistory = await request(app.getHttpServer()).get("/sales").expect(200);

    await request(app.getHttpServer())
      .post("/sales")
      .send({
        productId: activeProductId,
        quantity: beforeProduct.body.currentStock + 20,
      })
      .expect(400);

    const afterProduct = await request(app.getHttpServer())
      .get(`/products/${activeProductId}`)
      .expect(200);
    const afterHistory = await request(app.getHttpServer()).get("/sales").expect(200);

    expect(afterProduct.body.currentStock).toBe(beforeProduct.body.currentStock);
    expect(afterHistory.body.length).toBe(beforeHistory.body.length);
  });

  it("rejects sales for inactive products", async () => {
    await request(app.getHttpServer())
      .post("/sales")
      .send({
        productId: inactiveProductId,
        quantity: 1,
      })
      .expect(400);
  });
});
