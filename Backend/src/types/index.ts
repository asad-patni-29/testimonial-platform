import { Request } from 'express';
import { JwtPayload } from '../utils/jwt';

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface AuthRequest extends Request {
  user?: JwtPayload;
}

export interface ErrorResponse {
  success: false;
  message: string;
  error?: string;
  stack?: string;
}
