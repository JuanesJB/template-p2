import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  OneToOne,
  ManyToMany,
} from 'typeorm';
import { Character } from '../../character/entities/character.entity';

@Entity()
export class Location {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text')
  name: string;

  @Column('text')
  type: string;

  @Column('decimal', { precision: 12, scale: 2 })
  cost: number;

  @OneToOne(() => Character, (character) => character.property)
  owner: Character | null;

  @ManyToMany(() => Character, (character) => character.favoriteLocations)
  favoriteVisitors: Character[];
}
