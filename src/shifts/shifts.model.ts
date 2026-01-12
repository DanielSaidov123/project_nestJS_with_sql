import { Column, Model, Table, DataType } from 'sequelize-typescript';

@Table({ tableName: 'shifts' })
export class Shift extends Model<Shift> {
  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  startTime: Date;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  endTime: Date;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  location: string;
}
