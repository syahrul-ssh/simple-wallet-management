import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { Request, Response } from 'express';
import JSONAPISerializer from 'json-api-serializer';

const Serializer = new JSONAPISerializer();

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  constructor(
    private readonly logger: Logger,
  ) {}

  catch(exception: HttpException | any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response: Response = ctx.getResponse();

    const request: Request = ctx.getRequest();

    const { url } = request;
    const status = exception instanceof HttpException || +exception?.getStatus?.()
      ? +exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const stack = !exception.stack ? null : exception.stack;
    const errorResponse = (exception)?.response;

    const errorCode = (exception as any)?.response?.error || undefined;

    const errorMessage = errorResponse?.message
    || exception?.message
    || exception;

    let errorDefault: any = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: url,
      code: errorCode,
      message: errorMessage,
    };
    let firstMessage: any = null;

    const meta = {
      ...(errorResponse?.meta || {}),
      path: url,
      method: request.method,
      timestamp: new Date().toISOString(),
    };

    if (typeof errorMessage === 'object' && errorMessage.length) {
      const error = errorMessage.map((errmsg, index: number) => ({
        source: { pointer: url },
        code: errorCode,
        status: status as any,
        meta: index === 0 && meta,
        detail: errmsg,
      }));

      errorDefault = error;
      firstMessage = errorMessage[0];
    }

    const { meta: metas, ...error } = errorDefault;
    this.logger.error({
      request: {
        body: request.body,
        headers: request.headers,
      },
      cause: exception?.cause,
      errors: errorDefault,
      message: firstMessage || errorMessage,
    }, stack);

    response.status(status).json(Serializer.serializeError(errorDefault));
  }
}
