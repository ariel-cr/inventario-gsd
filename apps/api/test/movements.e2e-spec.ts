import { INestApplication, ValidationPipe } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { MongooseModule } from "@nestjs/mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import * as request from "supertest";
import { MovementsModule } from "../src/movements/movements.module";
import { ProductsModule } from "../src/products/products.module";

describe("Movements API", () => {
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
        MovementsModule,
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
        name: "Producto inactivo",
        description: "Solo para validar regla de movimientos",
        category: "tests",
        price: 2.5,
        initialStock: 4,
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

  it("creates an entry and increases current stock", async () => {
    const beforeResponse = await request(app.getHttpServer())
      .get(`/products/${activeProductId}`)
      .expect(200);

    const createResponse = await request(app.getHttpServer())
      .post("/movements")
      .send({
        type: "entrada",
        productId: activeProductId,
        quantity: 5,
      })
      .expect(201);

    expect(createResponse.body.type).toBe("entrada");
    expect(createResponse.body.product._id).toBe(activeProductId);

    const afterResponse = await request(app.getHttpServer())
      .get(`/products/${activeProductId}`)
      .expect(200);

    expect(afterResponse.body.currentStock).toBe(beforeResponse.body.currentStock + 5);
  });

  it("creates a valid exit and decreases current stock", async () => {
    const beforeResponse = await request(app.getHttpServer())
      .get(`/products/${activeProductId}`)
      .expect(200);

    await request(app.getHttpServer())
      .post("/movements")
      .send({
        type: "salida",
        productId: activeProductId,
        quantity: 3,
      })
      .expect(201);

    const afterResponse = await request(app.getHttpServer())
      .get(`/products/${activeProductId}`)
      .expect(200);

    expect(afterResponse.body.currentStock).toBe(beforeResponse.body.currentStock - 3);
  });

  it("lists recent movements newest first", async () => {
    const response = await request(app.getHttpServer())
      .get("/movements/recent")
      .expect(200);

    expect(response.body.length).toBeGreaterThanOrEqual(2);
    expect(response.body[0]).toHaveProperty("type");
    expect(response.body[0]).toHaveProperty("product");
    expect(new Date(response.body[0].createdAt).getTime()).toBeGreaterThanOrEqual(
      new Date(response.body[1].createdAt).getTime(),
    );
  });

  it("rejects an exit that would leave negative stock and does not persist it", async () => {
    const beforeProduct = await request(app.getHttpServer())
      .get(`/products/${activeProductId}`)
      .expect(200);
    const beforeRecent = await request(app.getHttpServer())
      .get("/movements/recent")
      .expect(200);

    await request(app.getHttpServer())
      .post("/movements")
      .send({
        type: "salida",
        productId: activeProductId,
        quantity: beforeProduct.body.currentStock + 50,
      })
      .expect(400);

    const afterProduct = await request(app.getHttpServer())
      .get(`/products/${activeProductId}`)
      .expect(200);
    const afterRecent = await request(app.getHttpServer())
      .get("/movements/recent")
      .expect(200);

    expect(afterProduct.body.currentStock).toBe(beforeProduct.body.currentStock);
    expect(afterRecent.body.length).toBe(beforeRecent.body.length);
  });

  it("rejects movements for inactive products", async () => {
    await request(app.getHttpServer())
      .post("/movements")
      .send({
        type: "entrada",
        productId: inactiveProductId,
        quantity: 2,
      })
      .expect(400);
  });
});
