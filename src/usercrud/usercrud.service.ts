import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {UserDocument,User} from './schemas/user.schema'
import {CreateUserDto} from './dto/create-user.dto'
import {UpdateUserDto} from './dto/update-user.dto'

@Injectable()
export class UsercrudService {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

      async create(CreateUserDto: CreateUserDto): Promise<User | string> {
        let temp_obj = CreateUserDto
        let data = await this.userModel.find({"name":temp_obj['name']})
        if(data.length > 0){
            return 'User Exist'
        }else{
            const createdCat = new this.userModel(CreateUserDto);
            return createdCat.save();
        }
      }
      async delete(CreateUserDto: CreateUserDto): Promise<string>{
        let temp_obj = CreateUserDto
        let data = await this.userModel.find({"name":temp_obj['name']})
        if(data.length == 0){
            return 'User does not exist'
        }else{
          // await this.userModel.deleteOne({"name":temp_obj['name']})
          await this.userModel.deleteMany({"name":temp_obj['name']})
          return 'User Deleted'
        }
      }
      async update(UpdateUserDto: UpdateUserDto): Promise<string>{
        const { id, ...updateData } = UpdateUserDto;
        const updatedUser = await this.userModel
        .findByIdAndUpdate(id, updateData, { new: true })
        .exec();
        if (!updatedUser) {
          return 'Not updated'
        }
        return 'updated'
      }
      async getAllData():Promise<User[]>{
        return this.userModel.find().exec()
      }
}
