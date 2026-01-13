import { Column, Model, Table, DataType } from 'sequelize-typescript';

@Table({ tableName: 'assignment' })
export class Assignment extends Model<Assignment> {
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  userId: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  shiftId: number;
}
