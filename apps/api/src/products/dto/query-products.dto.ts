import { IsIn, IsOptional } from "class-validator";

export class QueryProductsDto {
  @IsOptional()
  @IsIn(["active", "inactive", "all"])
  status?: "active" | "inactive" | "all";
}
