import { Module } from '@nestjs/common';
import { ProductModule } from './product/product.module';
import { MongooseModule } from '@nestjs/mongoose';
@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb+srv://davitberdzenishvili2004:Datobato27@cluster0.h9xrnj0.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',
    ),
    ProductModule,
  ],
})
export class AppModule {}
