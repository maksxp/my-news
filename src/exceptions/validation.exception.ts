import { HttpException, HttpStatus } from '@nestjs/common';

export class ValidationException extends HttpException {
  constructor(private readonly validationErrors: string[], statusCode: number = HttpStatus.BAD_REQUEST) {
    super({ errors: validationErrors, statusCode }, statusCode);
  }
}
