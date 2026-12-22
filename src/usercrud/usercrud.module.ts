import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsercrudService } from './usercrud.service';
import { User, UserSchema } from './schemas/user.schema';
import { UsercrudController } from './usercrud.controller';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  controllers: [UsercrudController],
  providers: [UsercrudService],
})
export class UsercrudModule {}
