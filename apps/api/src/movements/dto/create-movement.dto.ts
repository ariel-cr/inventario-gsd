import { IsIn, IsInt, IsMongoId, Min } from "class-validator";

export class CreateMovementDto {
  @IsIn(["entrada", "salida"])
  type!: "entrada" | "salida";

  @IsMongoId()
  productId!: string;

  @IsInt()
  @Min(1)
  quantity!: number;
}
