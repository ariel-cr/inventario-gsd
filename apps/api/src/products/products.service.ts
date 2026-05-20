import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Product, ProductDocument } from "./schemas/product.schema";

export type CreateProductDto = {
  name: string;
  description: string;
  category: string;
  price: number;
  initialStock: number;
  minimumStock: number;
};

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private readonly productModel: Model<ProductDocument>,
  ) {}

  async list() {
    return this.productModel.find().sort({ createdAt: -1 }).lean();
  }

  async create(payload: CreateProductDto) {
    const product = await this.productModel.create({
      ...payload,
      status: "active",
    });

    return product.toObject();
  }

  async count() {
    return this.productModel.countDocuments();
  }

  async seedDefaults(defaultProducts: CreateProductDto[]) {
    const count = await this.count();

    if (count === 0) {
      await this.productModel.insertMany(
        defaultProducts.map((product) => ({ ...product, status: "active" })),
      );
    }
  }
}
