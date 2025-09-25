
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Watering } from './watering.entity'

@Entity('plant') // Nom de la table
export class Plant {
  @PrimaryGeneratedColumn()
  id: number; // Clé primaire auto-incrémentée

  @Column()
  name: string; 

  @Column()
  species: string; 

  @Column({ type: 'date' })
  purchaseDate: Date;

  @Column({ nullable: true })
  imageUrl: string;
  
  // --- Champs pour la gestion de l'eau ---
  
  @Column({ type: 'int' })
  frequencyDays: number; // Fréquence d'arrosage en jours

  @Column()
  waterQuantity: string; // Quantité d'eau
  
  @Column({ type: 'timestamp', nullable: true })
  lastWatered: Date; // Date du dernier arrosage

 // 💡 RELATION CRITIQUE : Une plante peut avoir plusieurs arrosages
    @OneToMany(() => Watering, (watering) => watering.plant, { cascade: true })
    wateringEvents: Watering[]; // Le nom de cette propriété est utilisé dans le Service!
  
}