import { User } from '../types/user.types';
import { UserRepository } from '../repositories/user.repository';
import { CreateUserDtoType, UpdateUserDtoType } from '../dtos/user.dto';
import { v4 as uuidv4 } from 'uuid';

export class UserService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  // Create a new user
  createUser(dto: CreateUserDtoType): User {
    const existingUser = this.userRepository.findByEmail(dto.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const newUser: User = {
      id: uuidv4(),
      ...dto,
    };

    return this.userRepository.create(newUser);
  }

  // Update an existing user
  updateUser(id: string, dto: UpdateUserDtoType): User | undefined {
    return this.userRepository.update(id, dto);
  }

  // Get all users
  getAllUsers(): User[] {
    return this.userRepository.findAll();
  }

  // Get a user by ID
  getUserById(id: string): User | undefined {
    return this.userRepository.findById(id);
  }

  // Delete a user
  deleteUser(id: string): boolean {
    return this.userRepository.delete(id);
  }
}