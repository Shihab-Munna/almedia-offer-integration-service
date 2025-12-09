import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateOffersTable1700000000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'offers',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'name',
            type: 'varchar',
            length: '255',
          },
          {
            name: 'slug',
            type: 'varchar',
            length: '255',
            isUnique: true,
          },
          {
            name: 'description',
            type: 'text',
          },
          {
            name: 'requirements',
            type: 'text',
          },
          {
            name: 'thumbnail',
            type: 'varchar',
            length: '255',
          },
          {
            name: 'is_desktop',
            type: 'smallint',
            default: 0,
          },
          {
            name: 'is_android',
            type: 'smallint',
            default: 0,
          },
          {
            name: 'is_ios',
            type: 'smallint',
            default: 0,
          },
          {
            name: 'offer_url_template',
            type: 'varchar',
            length: '256',
          },
          {
            name: 'provider_name',
            type: 'varchar',
            length: '255',
            isNullable: true,
          },
          {
            name: 'external_offer_id',
            type: 'varchar',
            length: '255',
            isNullable: true,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('offers');
  }
}

