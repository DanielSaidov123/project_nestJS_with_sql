import {
  Column,
  Model,
  Table,
  DataType,
  BelongsTo,
  ForeignKey,
} from 'sequelize-typescript';
import { Shift } from 'src/shifts/shifts.model';
import { User } from 'src/users/users.model';

@Table({ tableName: 'assignment' })
export class Assignment extends Model<Assignment> {
  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  userId: number;

  @ForeignKey(() => Shift)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  shiftId: number;

  @BelongsTo(() => User)
  users: User;

  @BelongsTo(() => Shift)
  shifts: Shift;
}
