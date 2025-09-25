
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm'; 
import { Repository } from 'typeorm'; 
import { CreatePlantDto } from './dto/create-plant.dto'; 
import { Plant } from './plant.entity'; 
import { Watering } from './watering.entity'; 

@Injectable()
export class PlantsService {
  
  constructor(
    @InjectRepository(Plant)
    private plantsRepository: Repository<Plant>,
    @InjectRepository(Watering)
    private wateringRepository: Repository<Watering>,
  ) {}


  async findAll(): Promise<Plant[]> {
    return await this.plantsRepository.find({ relations: ['wateringEvents'] });
  }

  async create(plantDto: CreatePlantDto): Promise<Plant> {
    
    const plantToSave = this.plantsRepository.create(plantDto) as Plant; 
    plantToSave.purchaseDate = new Date(plantDto.purchaseDate);

    return await this.plantsRepository.save(plantToSave);
  }

  async findOne(id: number): Promise<Plant> {
    const plant = await this.plantsRepository.findOne({ 
        where: { id },
        relations: ['wateringEvents']
    });
    
    if (!plant) {
      throw new NotFoundException(`Plant with ID ${id} not found.`);
    }
    return plant;
  }

  async waterPlant(id: number): Promise<Plant> {
    const plant = await this.plantsRepository.findOne({ where: { id } });

    if (!plant) {
        throw new NotFoundException(`Plant with ID ${id} not found.`);
    }

    // 1. Créer l'entrée d'historique
    const newWateringEvent = this.wateringRepository.create({
        // La date est généralement définie par défaut, mais on peut l'initialiser
        wateringDate: new Date(), 
        // 💡 LIGNE CRITIQUE : Lier explicitement cet événement à la plante
        plant: plant, 
    });

    // 2. Mettre à jour la date du dernier arrosage sur la plante
    plant.lastWatered = newWateringEvent.wateringDate;

    // 3. Sauvegarder les deux : TypeORM doit sauvegarder l'événement (avec la FK) ET la plante (avec lastWatered)
    await this.wateringRepository.save(newWateringEvent);
    return await this.plantsRepository.save(plant);
}

 // Méthode pour récupérer l'historique d'arrosage
    async getWateringHistory(id: number): Promise<Watering[]> {
        
        // 💡 1. Utilisation de findOne pour récupérer la plante ET ses relations
        const plantWithHistory = await this.plantsRepository.findOne({
            where: { id },
            // 💡 2. C'EST LA CLÉ : Charger la relation 'wateringEvents' définie dans Plant.entity.ts
            relations: ['wateringEvents'], 
        });

        if (!plantWithHistory) {
            // Si la plante n'existe pas, lancez une exception
            throw new NotFoundException(`Plant with ID ${id} not found.`);
        }

        // 💡 3. Retourner uniquement la liste des événements d'arrosage, triée par date
        return plantWithHistory.wateringEvents.sort((a, b) => {
            // Tri décroissant (du plus récent au plus ancien)
            return b.wateringDate.getTime() - a.wateringDate.getTime();
        });
    }

     async determinePlantsDue(): Promise<Plant[]> {
    const plants = await this.findAll(); // Assurez-vous que findAll() est asynchrone

    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalise l'heure

    return plants.filter(plant => {
      // 1. Si la plante n'a jamais été arrosée
      if (!plant.lastWatered) {
        return true;
      }
      
      // 2. Calcul de la prochaine date due
      const lastWateredDate = new Date(plant.lastWatered);
      const nextWateringDate = new Date(lastWateredDate);
      nextWateringDate.setDate(lastWateredDate.getDate() + plant.frequencyDays);
      nextWateringDate.setHours(0, 0, 0, 0);

      // 3. La plante est due si la date d'échéance est aujourd'hui ou passée
      return nextWateringDate <= today;
    });
  }
}