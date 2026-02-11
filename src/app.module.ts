import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EnvConfigModule } from './shared/infrastructure/env-config/env-config.module';
import { ProductsModule } from './products/infrastructure/products.module';
import { OrdersModule } from './orders/infrastructure/order.module';

@Module({
  imports: [EnvConfigModule, ProductsModule, OrdersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
