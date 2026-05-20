import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { CreateMovementDto } from "./dto/create-movement.dto";
import { MovementsService } from "./movements.service";

@Controller("movements")
export class MovementsController {
  constructor(private readonly movementsService: MovementsService) {}

  @Post()
  create(@Body() body: CreateMovementDto) {
    return this.movementsService.create(body);
  }

  @Get("recent")
  listRecent(@Query("limit") limit?: string) {
    const parsedLimit = Number(limit);
    return this.movementsService.listRecent(
      Number.isFinite(parsedLimit) && parsedLimit > 0 ? parsedLimit : 6,
    );
  }
}
