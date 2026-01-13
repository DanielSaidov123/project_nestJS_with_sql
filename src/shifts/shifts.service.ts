import { Injectable } from '@nestjs/common';
import { CreateShiftDto } from './dto/create-shift.dto';
import { UpdateShiftDto } from './dto/update-shift.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Shift } from './shifts.model';

@Injectable()
export class ShiftsService {
  constructor(
    @InjectModel(Shift)
    private readonly ShiftModel: typeof Shift,
  ) {}

  create(createShiftDto: CreateShiftDto): Promise<Shift | undefined | void> {
    return this.ShiftModel.create(createShiftDto as Shift);
  }

  findAll() {
    return this.ShiftModel.findAll();
  }

  findOne(id: number) {
    return this.ShiftModel.findOne({
      where: { id },
    });
  }

  update(id: number, updateShiftDto: UpdateShiftDto) {
    this.ShiftModel.update(updateShiftDto, { where: { id } });
    const shift = this.ShiftModel.findOne({ where: { id } });
    return shift;
  }

  async remove(id: number) {
    const user = await this.ShiftModel.findOne({ where: { id } });
    if (user) {
      await user.destroy();
      console.log('User deleted successfully.');
    } else {
      console.log('User not found.');
    }
  }
}
