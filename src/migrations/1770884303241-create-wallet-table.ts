import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateWalletTable1770884303241 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "wallets" (
                "id" SERIAL PRIMARY KEY,
                "user_id" INTEGER NOT NULL,
                "balance" DECIMAL(15, 2) NOT NULL DEFAULT 0,
                "currency" VARCHAR(10) NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT NOW(),
                CONSTRAINT "fk_user_wallet" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE
            )
        `); 

        await queryRunner.query(`
            CREATE INDEX "wallet_user_id_index" ON "wallets" ("user_id")
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE "wallets"
        `);
    }

}
