import { Body, Controller, Get, Param, Post, Delete, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { User, UserRole } from '../schema/user-schema';
import { JwtAuthGuard } from 'src/auth/jwt.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Post()
    async create(
        @Body('username') username: string,
        @Body('password') password: string,
        @Body('role') role: UserRole = UserRole.USER
    ): Promise<User> {
        return this.userService.create(username, password, role);
    }

    @Get()
    async findAll(): Promise<User[]> {
        return this.userService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<User | null> {
        return this.userService.findById(id);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.ADMIN)
    async remove(@Param('id') id: string): Promise<User | null> {
        return this.userService.remove(id);
    }
}