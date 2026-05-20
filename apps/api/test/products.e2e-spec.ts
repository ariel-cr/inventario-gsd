import { INestApplication, ValidationPipe } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { MongooseModule } from "@nestjs/mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import * as request from "supertest";
import { ProductsModule } from "../src/products/products.module";

describe("Products API", () => {
  let app: INestApplication;
  let mongoServer: MongoMemoryServer;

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

    const listResponse = await request(app.getHttpServer()).get("/products").expect(200);
    expect(listResponse.body.some((product: { name: string }) => product.name === payload.name)).toBe(true);
  });
});
