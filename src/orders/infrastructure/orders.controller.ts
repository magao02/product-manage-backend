import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Inject,
  Query,
} from '@nestjs/common';

import { CreateOrderDto } from './dtos/create-order.dto';
import { CreateOrderUseCase } from '../application/usecases/createOrder.usecase';
import { GetOrderUseCase } from '../application/usecases/getOrder.usecase';
import { ListOrdersUseCase } from '../application/usecases/listOrders.usecase';
import { ListOrdersDto } from './dtos/list-order.dto';

@Controller('orders')
export class OrdersController {
  @Inject(CreateOrderUseCase.UseCase)
  private createOrderUseCase: CreateOrderUseCase.UseCase;

  @Inject(ListOrdersUseCase.UseCase)
  private listOrdersUseCase: ListOrdersUseCase.UseCase;

  @Inject(GetOrderUseCase.UseCase)
  private getOrderUseCase: GetOrderUseCase.UseCase;

  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.createOrderUseCase.execute(createOrderDto);
  }

  @Get()
  findAll(@Query() searchParams: ListOrdersDto) {
    return this.listOrdersUseCase.execute(searchParams);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getOrderUseCase.execute({ id });
  }
}
