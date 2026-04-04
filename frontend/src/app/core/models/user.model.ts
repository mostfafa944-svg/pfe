export type Role = 'ADMIN' | 'ORGANIZER' | 'PARTICIPANT';

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  createdAt?: string;
  enabled?: boolean;
  profilePicture?: string;
}

export interface UserPage {
  content: User[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}
