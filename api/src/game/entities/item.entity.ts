import {
  Entity,
  PrimaryKey,
  Property,
  Enum,
} from '@mikro-orm/decorators/legacy';

import { ItemType } from '../enums/item-type.enum.js';

@Entity()
export class Item {
  @PrimaryKey()
  id!: number;

  @Property({ unique: true })
  name!: string;

  @Property({ type: 'text', nullable: true })
  description?: string;

  @Enum(() => ItemType)
  type!: ItemType;
}