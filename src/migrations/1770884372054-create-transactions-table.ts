import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTransactionsTable1770884372054 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "transactions" (
                "id" SERIAL PRIMARY KEY,
                "sender_id" INTEGER NOT NULL,
                "receiver_id" INTEGER NOT NULL,
                "amount" DECIMAL(15, 2) NOT NULL,
                "status" VARCHAR(20) NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT NOW(),
                CONSTRAINT "fk_sender_transaction" FOREIGN KEY ("sender_id") REFERENCES "users"("id") ON DELETE CASCADE,
                CONSTRAINT "fk_receiver_transaction" FOREIGN KEY ("receiver_id") REFERENCES "users"("id") ON DELETE CASCADE
            );
        `);

        await queryRunner.query(`
            CREATE INDEX "transaction_sender_id_index" ON "transactions" ("sender_id");
            CREATE INDEX "transaction_receiver_id_index" ON "transactions" ("receiver_id");
            CREATE INDEX "transaction_status_index" ON "transactions" ("status");
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE "transactions";
        `);
    }

}
