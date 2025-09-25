import { Controller, Get, Post, Body, HttpCode, HttpStatus , Patch, Param} from '@nestjs/common';
import { PlantsService } from './plants.service';
import { CreatePlantDto } from './dto/create-plant.dto';
import { Plant } from './plant.entity'; 
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { Watering } from './watering.entity';

@ApiTags('plants')
@Controller('plants') 
 export class PlantsController {

     constructor(private readonly plantsService: PlantsService) {}

    @Post()
    @HttpCode(HttpStatus.CREATED)
        async create(@Body() createPlantDto: CreatePlantDto): Promise<Plant> {

        return await this.plantsService.create(createPlantDto);
    }

    @Get()
        async findAll(): Promise<Plant[]> {
        return await this.plantsService.findAll();
    }

    @Patch(':id/water')
    @ApiOperation({ summary: 'Marque une plante comme arrosée à la date actuelle' })
        async waterPlant(@Param('id') id: string): Promise<Plant> { 
        const plantId = parseInt(id, 10);
        return await this.plantsService.waterPlant(plantId);
    }

    @Get(':id')
        async findOne(@Param('id') id: string): Promise<Plant> {
        return await this.plantsService.findOne(parseInt(id, 10));
    }

    @Get(':id/history')
    @ApiOperation({ summary: 'Récupère l\'historique complet des arrosages pour une plante' })
        async getWateringHistory(@Param('id') id: string): Promise<Watering[]> {
        return await this.plantsService.getWateringHistory(parseInt(id, 10));
    }

    @Get('due')
    async findPlantsDue() {
        return this.plantsService.determinePlantsDue();
    }
    }