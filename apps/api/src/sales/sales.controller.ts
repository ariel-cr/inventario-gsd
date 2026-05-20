import { Body, Controller, Get, Post } from "@nestjs/common";
import { CreateSaleDto } from "./dto/create-sale.dto";
import { SalesService } from "./sales.service";

@Controller("sales")
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @Post()
  create(@Body() body: CreateSaleDto) {
    return this.salesService.create(body);
  }

  @Get()
  list() {
    return this.salesService.list();
  }
}
