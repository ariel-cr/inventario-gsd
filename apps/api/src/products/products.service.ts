import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { FilterQuery, Model } from "mongoose";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import { Product, ProductDocument } from "./schemas/product.schema";

export type ProductStatusFilter = "active" | "inactive" | "all";
export type ProductStatus = "active" | "inactive";

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private readonly productModel: Model<ProductDocument>,
  ) {}

  async list(status: ProductStatusFilter = "active") {
    const filter: FilterQuery<ProductDocument> =
      status === "all" ? {} : { status };

    return this.productModel.find(filter).sort({ createdAt: -1 }).lean();
  }

  async detail(id: string) {
    const product = await this.productModel.findById(id).lean();

    if (!product) {
      throw new NotFoundException("Producto no encontrado.");
    }

    return product;
  }

  async create(payload: CreateProductDto) {
    const product = await this.productModel.create({
      ...payload,
      currentStock: payload.initialStock,
      status: "active",
    });

    return product.toObject();
  }

  async update(id: string, payload: UpdateProductDto) {
    const existingProduct = await this.productModel.findById(id);

    if (!existingProduct) {
      throw new NotFoundException("Producto no encontrado.");
    }

    if (existingProduct.status === "inactive") {
      throw new BadRequestException(
        "Los productos inactivos no se pueden editar.",
      );
    }

    const nextInitialStock = payload.initialStock ?? existingProduct.initialStock;
    const nextMinimumStock = payload.minimumStock ?? existingProduct.minimumStock;

    if (nextMinimumStock > nextInitialStock) {
      throw new BadRequestException(
        "El stock minimo no puede ser mayor que el stock inicial.",
      );
    }

    if (typeof payload.initialStock === "number") {
      const stockDelta = payload.initialStock - existingProduct.initialStock;
      existingProduct.currentStock += stockDelta;
    }

    Object.assign(existingProduct, payload);
    await existingProduct.save();

    return existingProduct.toObject();
  }

  async updateStatus(id: string, status: ProductStatus) {
    if (!["active", "inactive"].includes(status)) {
      throw new BadRequestException("Estado de producto invalido.");
    }

    const product = await this.productModel.findById(id);

    if (!product) {
      throw new NotFoundException("Producto no encontrado.");
    }

    product.status = status;
    await product.save();

    return product.toObject();
  }

  async count() {
    return this.productModel.countDocuments();
  }

  async seedDefaults(defaultProducts: CreateProductDto[]) {
    const count = await this.count();

    if (count === 0) {
      await this.productModel.insertMany(
        defaultProducts.map((product) => ({
          ...product,
          currentStock: product.initialStock,
          status: "active",
        })),
      );
    }
  }
}
