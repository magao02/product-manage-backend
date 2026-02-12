import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EnvConfigModule } from './shared/infrastructure/env-config/env-config.module';
import { ProductsModule } from './products/infrastructure/products.module';
import { OrdersModule } from './orders/infrastructure/order.module';
import { PrismaService } from './shared/infrastructure/database/prisma/prisma.service';
import { DatabaseModule } from './shared/infrastructure/database/database.module';

@Module({
  imports: [EnvConfigModule, ProductsModule, OrdersModule, DatabaseModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
