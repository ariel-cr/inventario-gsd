import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Types } from "mongoose";
import { Model } from "mongoose";
import { Product, ProductDocument } from "../products/schemas/product.schema";
import { CreateMovementDto } from "./dto/create-movement.dto";
import { Movement, MovementDocument } from "./schemas/movement.schema";

@Injectable()
export class MovementsService {
  constructor(
    @InjectModel(Movement.name)
    private readonly movementModel: Model<MovementDocument>,
    @InjectModel(Product.name)
    private readonly productModel: Model<ProductDocument>,
  ) {}

  async create(payload: CreateMovementDto) {
    const product = await this.productModel.findById(payload.productId);

    if (!product) {
      throw new NotFoundException("Producto no encontrado.");
    }

    if (product.status !== "active") {
      throw new BadRequestException(
        "Solo se pueden registrar movimientos para productos activos.",
      );
    }

    if (payload.type === "salida" && payload.quantity > product.currentStock) {
      throw new BadRequestException(
        "La salida no puede dejar el stock en negativo.",
      );
    }

    product.currentStock += payload.type === "entrada" ? payload.quantity : -payload.quantity;
    await product.save();

    const movement = await this.movementModel.create({
      type: payload.type,
      product: product._id,
      quantity: payload.quantity,
    });

    const populatedMovement = await this.movementModel
      .findById(movement._id)
      .populate("product")
      .lean();

    if (!populatedMovement) {
      throw new NotFoundException("Movimiento no encontrado.");
    }

    return this.formatMovement(populatedMovement);
  }

  async listRecent(limit = 6) {
    const movements = await this.movementModel
      .find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate("product")
      .lean();

    return movements.map((movement) => this.formatMovement(movement));
  }

  private formatMovement(
    movement: {
      _id: Types.ObjectId | string;
      type: "entrada" | "salida";
      quantity: number;
      createdAt?: Date;
      updatedAt?: Date;
      product?:
        | (Product & { _id?: Types.ObjectId | string; currentStock: number; status: "active" | "inactive" })
        | Types.ObjectId
        | string
        | null;
    },
  ) {
    const product =
      movement.product && typeof movement.product === "object" && "name" in movement.product
        ? movement.product
        : null;

    return {
      _id: String(movement._id),
      type: movement.type,
      quantity: movement.quantity,
      createdAt: movement.createdAt,
      updatedAt: movement.updatedAt,
      product: product
        ? {
            _id: String(product._id),
            name: product.name,
            currentStock: product.currentStock,
            status: product.status,
          }
        : null,
    };
  }
}
