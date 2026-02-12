import { IsNotEmpty, IsNumber } from "class-validator";

export class TransactionDto {
  @IsNotEmpty()
  @IsNumber()
  receiverId: number;

  @IsNotEmpty()
  @IsNumber()
  amount: number;
}
