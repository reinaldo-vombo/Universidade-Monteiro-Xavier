import { AppError } from './app-Error';

export class ApiError extends AppError {
  constructor(
    message: string,
    statusCode: number,
    public readonly statusText?: string,
  ) {
    super(message, statusCode);
    this.name = 'ApiError';
  }
}
