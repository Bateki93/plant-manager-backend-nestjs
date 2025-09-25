// src/plants/watering.entity.ts

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Plant } from './plant.entity'; // Importez l'entité Plant

@Entity('watering_history')
export class Watering {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    wateringDate: Date;

    // 💡 RELATION CRITIQUE : Cette colonne crée la clé étrangère (plantId)
    @ManyToOne(() => Plant, (plant) => plant.wateringEvents)
    plant: Plant;
}