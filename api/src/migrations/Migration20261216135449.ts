import { Migration } from '@mikro-orm/migrations';

export class Migration20261216135449 extends Migration {

  override name = 'Migration20261216135449';

  override up(): void | Promise<void> {
    this.addSql(`select 1`);
  }

  override down(): void | Promise<void> {
    this.addSql(`select 1`);
  }

}
