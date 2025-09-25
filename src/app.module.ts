
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; 
import { PlantsModule } from './plants/plants.module';
import { Plant } from './plants/plant.entity'; 
import { Watering } from './plants/watering.entity';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
   
    // TypeOrmModule.forRoot({
    //   type: 'postgres',         
    //   host: 'localhost',        
    //   port: 5432,               
    //   username: 'postgres', 
    //   password: '123456', 
    //   database: 'plants_db',  
  
    //   entities: [Plant, Watering], 
      
    //   synchronize: true,
    // }),
     TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL, // 💡 Lire l'URL de Render
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // À désactiver en vraie production !
      ssl: { 
        rejectUnauthorized: false // Souvent nécessaire pour Render/Heroku car ils utilisent des certificats auto-signés
      }
    }),

    PlantsModule,
    ScheduleModule.forRoot(),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}