/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Controller } from '@nestjs/common';
import { LoggingService } from './logging.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { LOGGING_PATTERN } from '@app/contracts/logging/logging.pattern';
import { CreateUserDto } from '@app/contracts/logging/create-user.dto';

@Controller()
export class LoggingController {
  constructor(private readonly loggingService: LoggingService) {}

  @MessagePattern(LOGGING_PATTERN.SIGNUP)
  signup(@Payload() data: CreateUserDto) {
    try {
      const serviceStart = process.hrtime.bigint();
      const result = this.loggingService.signup(data);
      const serviceEnd = process.hrtime.bigint();
      console.log(
        `
        [MICROSERVICE] Request for signup received at ${Number(serviceStart) / 1_000_000} ms
        [MICROSERVICE] Processing time: ${(Number(serviceEnd - serviceStart) / 1_000_000).toFixed(3)} ms`,
      );
      return result;
    } catch (e: any) {
      if (e instanceof Error) {
        return {
          message: e.message,
        };
      }
      return {
        message: e.message,
      };
    }
  }

  @MessagePattern(LOGGING_PATTERN.LOGIN)
  login(@Payload() data: CreateUserDto) {
    try {
      const serviceStart = process.hrtime.bigint();
      const result = this.loggingService.login(data);
      const serviceEnd = process.hrtime.bigint();
      console.log(
        `
        [MICROSERVICE] Request for signup received at ${Number(serviceStart) / 1_000_000} ms
        [MICROSERVICE] Processing time: ${(Number(serviceEnd - serviceStart) / 1_000_000).toFixed(3)} ms`,
      );
      return result;
    } catch (e: unknown) {
      if (e instanceof Error) {
        return {
          message: e.message,
        };
      }
      return {
        message: 'Something went wrong',
      };
    }
  }
}
