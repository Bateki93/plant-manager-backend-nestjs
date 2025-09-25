import { ApiProperty } from '@nestjs/swagger';

export class CreatePlantDto {
  
  @ApiProperty({ example: 'Ficus Lyrata', description: 'Nom commun de la plante' })
  name: string;
  
  @ApiProperty({ example: 'Ficus benghalensis', description: 'Nom botanique/espèce' })
  species: string;
  
  @ApiProperty({ example: '2025-01-15', description: 'Date d\'achat (format YYYY-MM-DD)', type: 'string', format: 'date' })
  purchaseDate: Date;
  
  @ApiProperty({ example: 'http://image.com/ficus.jpg', description: 'URL de l\'image (optionnel)', required: false })
  imageUrl?: string;
  
  @ApiProperty({ example: 7, description: 'Fréquence d\'arrosage en jours' })
  frequencyDays: number;
  
  @ApiProperty({ example: 'Moyen', description: 'Quantité d\'eau (Petit, Moyen, Grand)' })
  waterQuantity: string;
}