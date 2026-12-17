import { Injectable } from '@nestjs/common';
import { UserRepository } from './domain/user.repository.js';

@Injectable()
export class UsersService {
    constructor(private readonly userRepository:UserRepository){}
    // create()
}
