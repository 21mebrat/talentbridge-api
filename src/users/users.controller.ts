
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';

import { UsersService } from './users.service.js';

import { UserCreateDto } from './dto/create-user.dto.js';
import { UserUpdateDto } from './dto/update-user.dto.js';
import { UserQueryDto } from './dto/query-user.dto.js';
import { UserDto } from './dto/user.dto.js';

@ApiTags('Users')
@ApiBearerAuth()
@Controller({
  path: 'users',
  version: '1',
})
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  @Post()
  @ApiCreatedResponse({
    type: UserDto,
    description: 'User successfully created.',
  })
  async create(
    @Body() userCreateDto: UserCreateDto,
  ): Promise<UserDto> {
    // Registration must hash the password and construct
    // domain user data before calling UsersService.create().
    // Delegate this endpoint to AuthService instead.
    throw new Error(
      'User creation must be handled by the authentication registration workflow.',
    );
  }

  @Get()
  @ApiOkResponse({
    description: 'Users successfully retrieved.',
  })
  findAll(
    @Query() query: UserQueryDto,
  ) {
    return this.usersService.findAll(query);
  }

  @Get(':id')
  @ApiParam({
    name: 'id',
    type: String,
    description: 'MongoDB user ID.',
  })
  @ApiOkResponse({
    type: UserDto,
    description: 'User successfully retrieved.',
  })
  findById(
    @Param('id') id: string,
  ) {
    return this.usersService.findById(id);
  }

  @Get('email/:email')
  @ApiParam({
    name: 'email',
    type: String,
  })
  @ApiOkResponse({
    type: UserDto,
    description: 'User successfully retrieved.',
  })
  findByEmail(
    @Param('email') email: string,
  ) {
    return this.usersService.findByEmail(email);
  }

  @Patch(':id')
  @ApiParam({
    name: 'id',
    type: String,
    description: 'MongoDB user ID.',
  })
  @ApiOkResponse({
    type: UserDto,
    description: 'User successfully updated.',
  })
  update(
    @Param('id') id: string,
    @Body() userUpdateDto: UserUpdateDto,
  ) {
    return this.usersService.update(id, userUpdateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiParam({
    name: 'id',
    type: String,
    description: 'MongoDB user ID.',
  })
  @ApiNoContentResponse({
    description: 'User successfully deleted.',
  })
  async delete(
    @Param('id') id: string,
  ): Promise<void> {
    await this.usersService.delete(id);
  }
}
