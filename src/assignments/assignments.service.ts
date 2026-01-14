import { Injectable } from '@nestjs/common';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Assignment } from './assignments.model';

@Injectable()
export class AssignmentsService {
  constructor(
    @InjectModel(Assignment)
    private readonly AssignmentNodul: typeof Assignment,
  ) {}

  create(createAssignmentDto: CreateAssignmentDto) {
    return  this.AssignmentNodul.create(createAssignmentDto as Assignment);
  }

  findAll() {
    return this.AssignmentNodul.findAll();
  }

  findOne(id: number) {
    return  this.AssignmentNodul.findOne({
      where: { id },
    });
  }

  update(id: number, updateAssignmentDto: UpdateAssignmentDto) {
   this.AssignmentNodul.update(updateAssignmentDto, { where: { id } });
    const user = this.AssignmentNodul.findOne({ where: { id } });
    return user;
  }

  async remove(id: number) {
    const user = await this.AssignmentNodul.findOne({ where: { id } });
    if (user) {
      await user.destroy();
      return 'User deleted successfully.'
    } else {
      
      return 'User not found.'
    }

  }
}
