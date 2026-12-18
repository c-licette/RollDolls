import {
  Entity,
  PrimaryKey,
  Property,
} from '@mikro-orm/decorators/legacy';  

@Entity()
export class Race {
  @PrimaryKey()
  id!: number;

  @Property({ unique: true })
  name!: string;

  @Property({ type: 'text', nullable: true })
  description?: string;

  @Property({ nullable: true })
  image?: string;
}
