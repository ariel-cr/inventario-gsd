import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  Validate,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from "class-validator";

@ValidatorConstraint({ name: "stockRange", async: false })
class StockRangeConstraint implements ValidatorConstraintInterface {
  validate(_: unknown, args?: ValidationArguments) {
    const product = args?.object as CreateProductDto | undefined;
    const initialStock = product?.initialStock;
    const minimumStock = product?.minimumStock;

    if (typeof initialStock !== "number" || typeof minimumStock !== "number") {
      return true;
    }

    return minimumStock <= initialStock;
  }

  defaultMessage() {
    return "minimumStock no puede ser mayor que initialStock";
  }
}

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsOptional()
  description = "";

  @IsString()
  @IsNotEmpty()
  category!: string;

  @IsNumber()
  @Min(0.01)
  price!: number;

  @IsNumber()
  @Min(0)
  initialStock!: number;

  @IsNumber()
  @Min(0)
  @Validate(StockRangeConstraint)
  minimumStock!: number;
}
