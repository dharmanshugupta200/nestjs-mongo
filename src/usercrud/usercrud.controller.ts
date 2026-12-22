import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserSchema,User } from './schemas/user.schema';
import {UsercrudService} from './usercrud.service'

@Controller('usercrud')
export class UsercrudController {
    constructor(private readonly UsercrudService:UsercrudService){}

    @Post('create')
    async create(@Body() CreateUserDto): Promise <User | string>{
       return this.UsercrudService.create(CreateUserDto)
    }

     @Put('update')
     async update(@Body() UpdateUserDto) : Promise <User| string>{
       return this.UsercrudService.update(UpdateUserDto)
     }

    @Delete('delete')
    async delete(@Body() CreateUserDto): Promise <string>{
       return this.UsercrudService.delete(CreateUserDto)
    }

    @Get('allUsers')
    async getAllData(): Promise <User[]>{
       return this.UsercrudService.getAllData()
    }
}
