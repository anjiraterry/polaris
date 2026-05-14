import { applyDecorators, Type } from '@nestjs/common';
import { ApiExtraModels, ApiResponse, getSchemaPath } from '@nestjs/swagger';
import { SuccessResponseDto, ErrorResponseDto } from '../dto/response.dto';

export const ApiStandardResponse = <TModel extends Type<any>>(options: {
  type?: TModel;
  isArray?: boolean;
  status?: number;
  description?: string;
}) => {
  const status = options.status || 200;
  
  const dataSchema = options.type
    ? options.isArray
      ? { type: 'array', items: { $ref: getSchemaPath(options.type) } }
      : { $ref: getSchemaPath(options.type) }
    : { type: 'object' }; // default when no type is provided

  const decorators = [
    ApiResponse({
      status,
      description: options.description || 'Successful operation',
      schema: {
        allOf: [
          { $ref: getSchemaPath(SuccessResponseDto) },
          {
            properties: {
              data: dataSchema,
            },
          },
        ],
      },
    }),
    ApiResponse({
      status: 400,
      description: 'Bad Request',
      type: ErrorResponseDto,
    }),
    ApiResponse({
      status: 500,
      description: 'Internal Server Error',
      type: ErrorResponseDto,
    }),
  ];

  if (options.type) {
    decorators.push(ApiExtraModels(SuccessResponseDto, options.type));
  } else {
    decorators.push(ApiExtraModels(SuccessResponseDto));
  }

  return applyDecorators(...decorators);
};
