import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DocscanModule } from './docscan/docscan.module';
import { CatsModule } from './cats/cats.module';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { UsercrudModule } from './usercrud/usercrud.module';


@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/nestjs-demo'),
    DocscanModule, CatsModule, UsersModule,UsercrudModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
