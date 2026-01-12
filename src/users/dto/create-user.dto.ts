import { Role } from "src/auth/role.enum";

export class CreateUserDto {
  userId: number;
  username: string;
  password: string;
  role : Role
}
