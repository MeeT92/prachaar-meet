export interface DummyUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  company?: {
    name: string;
  };
}

export interface DummyUsersResponse {
  users: DummyUser[];
  total: number;
  skip: number;
  limit: number;
}
