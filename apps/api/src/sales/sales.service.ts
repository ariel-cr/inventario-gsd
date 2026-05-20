import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, Types } from "mongoose";
import { Product, ProductDocument } from "../products/schemas/product.schema";
import { CreateSaleDto } from "./dto/create-sale.dto";
import { Sale, SaleDocument } from "./schemas/sale.schema";

@Injectable()
export class SalesService {
  constructor(
    @InjectModel(Sale.name)
    private readonly saleModel: Model<SaleDocument>,
    @InjectModel(Product.name)
    private readonly productModel: Model<ProductDocument>,
  ) {}

  async create(payload: CreateSaleDto) {
    const product = await this.productModel.findById(payload.productId);

    if (!product) {
      throw new NotFoundException("Producto no encontrado.");
    }

    if (product.status !== "active") {
      throw new BadRequestException(
        "Solo se pueden registrar ventas para productos activos.",
      );
    }

    if (payload.quantity > product.currentStock) {
      throw new BadRequestException(
        "La venta no puede dejar el stock en negativo.",
      );
    }

    const unitPrice = product.price;
    const total = Number((unitPrice * payload.quantity).toFixed(2));

    product.currentStock -= payload.quantity;
    await product.save();

    const sale = await this.saleModel.create({
      product: product._id,
      quantity: payload.quantity,
      unitPrice,
      total,
    });

    const populatedSale = await this.saleModel.findById(sale._id).populate("product").lean();

    if (!populatedSale) {
      throw new NotFoundException("Venta no encontrada.");
    }

    return this.formatSale(populatedSale);
  }

  async list() {
    const sales = await this.saleModel
      .find()
      .sort({ createdAt: -1, _id: -1 })
      .populate("product")
      .lean();

    return sales.map((sale) => this.formatSale(sale));
  }

  private formatSale(
    sale: {
      _id: Types.ObjectId | string;
      quantity: number;
      unitPrice: number;
      total: number;
      createdAt?: Date;
      updatedAt?: Date;
      product?:
        | (Product & { _id?: Types.ObjectId | string })
        | Types.ObjectId
        | string
        | null;
    },
  ) {
    const product =
      sale.product && typeof sale.product === "object" && "name" in sale.product
        ? sale.product
        : null;

    return {
      _id: String(sale._id),
      quantity: sale.quantity,
      unitPrice: sale.unitPrice,
      total: sale.total,
      createdAt: sale.createdAt,
      updatedAt: sale.updatedAt,
      product: product
        ? {
            _id: String(product._id),
            name: product.name,
          }
        : null,
    };
  }
}
