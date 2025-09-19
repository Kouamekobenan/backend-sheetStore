import {  Controller, Get, Param, Patch} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
} from '@nestjs/swagger';
import { CreateUserDto } from '../application/dtos/create-user.dto';
import { ResponseHelper } from 'src/common/helpers/response.helper';
import { GetUserUseCase } from '../application/usecases/get-user-byId.useCase';
import { User } from '../domain/entities/user.entity';
import { SuccessResponse } from 'src/common/types/response-controller.type';
import { FindAllUserUseCase } from '../application/usecases/findAll-users.usecase';
import { ChangeSubscriptionUseCase } from '../application/usecases/change-sub.usecase';

@Controller('users')
@ApiTags('user')
export class UserController {
  constructor(
    // private readonly createUserUsecase: CreateUserUseCase,
    private readonly getUserUseCase: GetUserUseCase,
    private readonly findAllUserUseCase: FindAllUserUseCase,
    private readonly changeSubscriptionUseCase: ChangeSubscriptionUseCase,
  ) {}
  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a user by ID' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'The unique identifier of the user',
    example: 'f3b1c8e7-9d6a-4f2c-8c4d-6b5a8f123456',
  })
  @ApiResponse({
    status: 200,
    description: 'User successfully retrieved',
    type: User, // tu peux wrapper via SuccessResponse si tu l’as décoré avec @ApiExtraModels
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid user ID provided',
  })
  @ApiResponse({
    status: 404,
    description: 'User not found',
  })
  async execute(@Param('id') id: string): Promise<SuccessResponse<User>> {
    const user = await this.getUserUseCase.execute(id);
    const res = ResponseHelper.success(user);
    return res;
  }
  @Get()
  @ApiOperation({ summary: 'Retrieve a users all' })
  async findAll(): Promise<SuccessResponse<User[]>> {
    const user = await this.findAllUserUseCase.execute();
    const res = ResponseHelper.success(user);
    return res;
  }
  @Patch(':id')
  @ApiOperation({ summary: 'Change user subscription' })
  @ApiParam({
    name: 'id',
    description: 'ID of the user',
    type: String,
    example: 'c5e2f6a8-1b5c-4e27-b9f6-9a7d7f8c1234',
  })
  @ApiResponse({
    status: 201,
    description: 'User subscription changed successfully',
    schema: {
      example: {
        statusCode: 201,
        message: 'User change her subscription successfuly',
        data: null,
      },
    },
  })
  @ApiResponse({ status: 404, description: 'User not found' })
  async changeSub(@Param('id') userId: string) {
    await this.changeSubscriptionUseCase.execute(userId);
    return ResponseHelper.response(
      'User change her subscription successfuly',
      201,
    );
  }
}
