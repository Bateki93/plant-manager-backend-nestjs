
import { ApiProperty } from '@nestjs/swagger';

export class WaterPlantDto {
  @ApiProperty({ 
    description: 'Confirme que l\'arrosage a été effectué avec succès', 
    example: true,
    required: false
  })
  readonly isWatered: boolean;
}