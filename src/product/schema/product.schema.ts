import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

@Schema()
export class Product {
  @IsNotEmpty()
  @IsString()
  @Prop({ required: true })
  name: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  @Prop({ required: true })
  price: number;

  @IsNotEmpty()
  @IsString()
  @Prop({ required: true })
  category: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
