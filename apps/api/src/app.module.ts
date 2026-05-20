import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { DatabaseModule } from "./database/database.module";
import { MovementsModule } from "./movements/movements.module";
import { ProductsModule } from "./products/products.module";
import { SalesModule } from "./sales/sales.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    ProductsModule,
    MovementsModule,
    SalesModule,
  ],
})
export class AppModule {}
