export interface SignupDto {
  name: string;
  email: string;
  password: string;
  role: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface LoginDto {
  email: string;
  password: string;
}
