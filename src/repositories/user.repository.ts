import { User } from '../types/user.types';

// In-memory storage for users
const users: User[] = [];

export class UserRepository {
  // Create a new user
  create(user: User): User {
    users.push(user);
    return user;
  }

  // Find a user by ID
  findById(id: string): User | undefined {
    return users.find(user => user.id === id);
  }

  // Find a user by email
  findByEmail(email: string): User | undefined {
    return users.find(user => user.email === email);
  }

  // Get all users
  findAll(): User[] {
    return users;
  }

  // Update a user
  update(id: string, updatedUser: Partial<User>): User | undefined {
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) return undefined;

    users[userIndex] = { ...users[userIndex], ...updatedUser };
    return users[userIndex];
  }

  // Delete a user
  delete(id: string): boolean {
    const userIndex = users.findIndex(user => user.id === id);
    if (userIndex === -1) return false;

    users.splice(userIndex, 1);
    return true;
  }
}