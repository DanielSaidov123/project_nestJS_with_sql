import {
  Column,
  Model,
  Table,
  DataType,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { User } from 'src/users/users.model';

@Table({ tableName: 'message' })
export class MessageTable extends Model<MessageTable> {
  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  userID: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  title: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  TOuser: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  message: String;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  status: String;

  @BelongsTo(() => User)
  users: User;
}
