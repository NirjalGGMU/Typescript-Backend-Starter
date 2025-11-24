import { Request, Response } from 'express';
import { UserService } from '../services/user.service';
import { CreateUserDto, UpdateUserDto } from '../dtos/user.dto';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  // Create a new user
  async createUser(req: Request, res: Response): Promise<Response> {
    try {
      const parsedData = CreateUserDto.parse(req.body);
      const user = this.userService.createUser(parsedData);
      return res.status(201).json(user);
    } catch (error) {
      return res.status(400).json({ message: (error as Error).message });
    }
  }

  // Get all users
  async getAllUsers(req: Request, res: Response): Promise<Response> {
    const users = this.userService.getAllUsers();
    return res.status(200).json(users);
  }

  // Get a user by ID
  async getUserById(req: Request, res: Response): Promise<Response> {
    const user = this.userService.getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(200).json(user);
  }

  // Update a user
  async updateUser(req: Request, res: Response): Promise<Response> {
    try {
      const parsedData = UpdateUserDto.parse(req.body);
      const user = this.userService.updateUser(req.params.id, parsedData);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      return res.status(200).json(user);
    } catch (error) {
      return res.status(400).json({ message: (error as Error).message });
    }
  }

  // Delete a user
  async deleteUser(req: Request, res: Response): Promise<Response> {
    const success = this.userService.deleteUser(req.params.id);
    if (!success) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(204).send();
  }
}