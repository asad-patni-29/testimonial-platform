import { Request, Response, NextFunction } from "express";

export interface ValidationRule {
  field: string;
  required?: boolean;
  type?: "string" | "number" | "email";
  min?: number;
  max?: number;
  minValue?: number;
  maxValue?: number;
  integer?: boolean;
  enum?: string[];
}

export interface ValidationError {
  field: string;
  message: string;
}

const emailRegex = /^\S+@\S+\.\S+$/;

export const validate = (rules: ValidationRule[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const errors: ValidationError[] = [];

    for (const rule of rules) {
      const value = req.body[rule.field];

      if (
        rule.required &&
        (value === undefined || value === null || value === "")
      ) {
        errors.push({
          field: rule.field,
          message: `${rule.field} is required`,
        });
        continue;
      }

      if (
        !rule.required &&
        (value === undefined || value === null || value === "")
      ) {
        continue;
      }

      if (rule.type === "string" && typeof value !== "string") {
        errors.push({
          field: rule.field,
          message: `${rule.field} must be a string`,
        });
        continue;
      }

      if (rule.type === "number" && typeof value !== "number") {
        errors.push({
          field: rule.field,
          message: `${rule.field} must be a number`,
        });
        continue;
      }

      if (rule.type === "email" && typeof value === "string") {
        if (!emailRegex.test(value)) {
          errors.push({
            field: rule.field,
            message: `${rule.field} must be a valid email address`,
          });
          continue;
        }
      }

      if (rule.type === "string" && typeof value === "string") {
        if (rule.min !== undefined && value.trim().length < rule.min) {
          errors.push({
            field: rule.field,
            message: `${rule.field} must be at least ${rule.min} characters`,
          });
        }
        if (rule.max !== undefined && value.trim().length > rule.max) {
          errors.push({
            field: rule.field,
            message: `${rule.field} cannot exceed ${rule.max} characters`,
          });
        }
      }

      if (rule.type === "number" && typeof value === "number") {
        if (rule.integer && !Number.isInteger(value)) {
          errors.push({
            field: rule.field,
            message: `${rule.field} must be an integer`,
          });
        }
        if (rule.minValue !== undefined && value < rule.minValue) {
          errors.push({
            field: rule.field,
            message: `${rule.field} must be at least ${rule.minValue}`,
          });
        }
        if (rule.maxValue !== undefined && value > rule.maxValue) {
          errors.push({
            field: rule.field,
            message: `${rule.field} cannot exceed ${rule.maxValue}`,
          });
        }
      }

      if (rule.enum && !rule.enum.includes(value)) {
        errors.push({
          field: rule.field,
          message: `${rule.field} must be one of: ${rule.enum.join(", ")}`,
        });
      }
    }

    if (errors.length > 0) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors,
      });
      return;
    }

    next();
  };
};
