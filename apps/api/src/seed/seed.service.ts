import { Injectable } from "@nestjs/common";
import { ProductsService } from "../products/products.service";

@Injectable()
export class SeedService {
  constructor(private readonly productsService: ProductsService) {}

  async seedProductsIfEmpty() {
    await this.productsService.seedDefaults([
      {
        name: "Cafe molido",
        description: "Bolsa de cafe para venta en mostrador",
        category: "bebidas",
        price: 6.5,
        initialStock: 18,
        minimumStock: 5,
      },
      {
        name: "Galletas de mantequilla",
        description: "Paquete familiar de galletas",
        category: "snacks",
        price: 3.25,
        initialStock: 30,
        minimumStock: 8,
      },
    ]);
  }
}
