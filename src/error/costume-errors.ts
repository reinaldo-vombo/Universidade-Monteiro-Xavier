import { AppError } from './app-Error';

export class BadRequestError extends AppError {
  constructor(message = 'Pedido inválido.') {
    super(message, 400, 'BAD_REQUEST');
  }
}
