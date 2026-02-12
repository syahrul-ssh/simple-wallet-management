import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.entity";

@Entity('transactions')
export class Transaction {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'sender_id' })
  senderId: number;

  @Column({ name: 'receiver_id' })
  receiverId: number;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  amount: number;

  @Column()
  status: string;

  @Column({ name: 'created_at', type: 'timestamp', default: () => 'NOW()' })
  createdAt: Date;

  @ManyToOne(() => User, (user) => user.sender_transactions)
  @JoinColumn({name: "sender_id", referencedColumnName: "id"})
  sender: User;

  @ManyToOne(() => User, (user) => user.receiver_transactions)
  @JoinColumn({name: "receiver_id", referencedColumnName: "id"})
  receiver: User;
}
