import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true })
  name!: string;

  @Prop({ default: "" })
  description!: string;

  @Prop({ required: true })
  category!: string;

  @Prop({ required: true })
  price!: number;

  @Prop({ required: true })
  initialStock!: number;

  @Prop({ required: true })
  currentStock!: number;

  @Prop({ required: true })
  minimumStock!: number;

  @Prop({ default: "active" })
  status!: "active" | "inactive";
}

export const ProductSchema = SchemaFactory.createForClass(Product);
