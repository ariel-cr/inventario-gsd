import { Body, Controller, Get, Post } from "@nestjs/common";
import { IsNotEmpty, IsNumber, IsString } from "class-validator";
import { ProductsService } from "./products.service";

class CreateProductBody {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  description!: string;

  @IsString()
  @IsNotEmpty()
  category!: string;

  @IsNumber()
  price!: number;

  @IsNumber()
  initialStock!: number;

  @IsNumber()
  minimumStock!: number;
}

@Controller("products")
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  list() {
    return this.productsService.list();
  }

  @Post()
  create(@Body() body: CreateProductBody) {
    return this.productsService.create(body);
  }
}
