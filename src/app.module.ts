
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; 
import { PlantsModule } from './plants/plants.module';
import { Plant } from './plants/plant.entity'; 
import { Watering } from './plants/watering.entity';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
   
    TypeOrmModule.forRoot({
      type: 'postgres',         
      host: 'localhost',        
      port: 5432,               
      username: 'postgres', 
      password: '123456', 
      database: 'plants_db',  
      
      // TypeORM utilise cette liste pour créer les tables
      entities: [Plant, Watering], 
      
      // Si true, TypeORM va créer/mettre à jour les tables à chaque lancement de l'app.
      synchronize: true,
    }),
    
    // 4. Import du Module de l'Application
    PlantsModule,
    ScheduleModule.forRoot(),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}