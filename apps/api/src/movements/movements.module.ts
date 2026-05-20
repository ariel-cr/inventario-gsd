import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Product, ProductSchema } from "../products/schemas/product.schema";
import { MovementsController } from "./movements.controller";
import { MovementsService } from "./movements.service";
import { Movement, MovementSchema } from "./schemas/movement.schema";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Movement.name, schema: MovementSchema },
      { name: Product.name, schema: ProductSchema },
    ]),
  ],
  controllers: [MovementsController],
  providers: [MovementsService],
  exports: [MovementsService],
})
export class MovementsModule {}
