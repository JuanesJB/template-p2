import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  OneToOne,
  ManyToMany,
  JoinTable,
  JoinColumn,
} from 'typeorm';
import { Location } from '../../location/entities/location.entity';

@Entity()
export class Character {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text')
  name: string;

  @Column('decimal', { precision: 10, scale: 2 })
  salary: number;

  @Column('bool', { default: false })
  employee: boolean;

  @OneToOne(() => Location, (location) => location.owner, { nullable: true })
  @JoinColumn({ name: 'property_id' })
  property: Location | null;

  @ManyToMany(() => Location, (location) => location.favoriteVisitors)
  @JoinTable({
    name: 'character_favorites',
    joinColumn: { name: 'character_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'location_id', referencedColumnName: 'id' },
  })
  favoriteLocations: Location[];
}
