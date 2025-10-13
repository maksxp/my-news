import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { ValidationException } from '../exceptions/validation.exception';

@Injectable()
export class ValidationPipe implements PipeTransform {
  async transform(value: any, metadata: ArgumentMetadata): Promise<any> {
    if (!metadata.metatype) {
      throw new BadRequestException('Validation failed: metatype is undefined');
    }

    const instance = plainToInstance(metadata.metatype, value);
    const errors = await validate(instance);
    if (errors.length) {
      const exceptionDetails = errors.map(error => {
        const errorMessages = Object.values(error.constraints || {}).filter(Boolean);
        return `${error.property} - ${errorMessages.join(', ')}`;
      })
      throw new ValidationException(exceptionDetails);
    }
    return value;
  }
}