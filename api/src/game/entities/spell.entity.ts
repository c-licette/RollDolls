import {
  Entity,
  PrimaryKey,
  Property,
  Enum,
} from '@mikro-orm/decorators/legacy';

import { SpellCategory } from '../enums/spell-category.enum.js';

@Entity()
export class Spell {
  @PrimaryKey()
  id!: number;

  @Property({ unique: true })
  name!: string;

  @Property({ type: 'text', nullable: true })
  description?: string;

  @Enum(() => SpellCategory)
  category!: SpellCategory;
}