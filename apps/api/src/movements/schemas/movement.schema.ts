import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";
import { Product } from "../../products/schemas/product.schema";

export type MovementDocument = HydratedDocument<Movement>;

@Schema({ timestamps: true })
export class Movement {
  @Prop({ enum: ["entrada", "salida"], required: true })
  type!: "entrada" | "salida";

  @Prop({ type: Types.ObjectId, ref: Product.name, required: true })
  product!: Types.ObjectId;

  @Prop({ required: true, min: 1 })
  quantity!: number;
}

export const MovementSchema = SchemaFactory.createForClass(Movement);
