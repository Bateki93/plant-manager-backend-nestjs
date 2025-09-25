// src/plants/plants.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlantsService } from './plants.service';
import { PlantsController } from './plants.controller';

import { Plant } from './plant.entity';
import { Watering } from './watering.entity'; 

@Module({
  imports: [
    TypeOrmModule.forFeature([Plant, Watering]), 
  ],
  controllers: [PlantsController],
  providers: [PlantsService],
  exports: [PlantsService] 
})
export class PlantsModule {}