import { CreateOrderUseCase } from '@/orders/application/usecases/createOrder.usecase';
import { OrderItem, OrderStatus } from '@/orders/domain/entities/order.entity';

export class CreateOrderDto implements CreateOrderUseCase.Input {
  items: OrderItem[];
  status: OrderStatus;
}
