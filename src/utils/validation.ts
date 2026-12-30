import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { z } from 'zod';
import { ApiError } from '@/api/ApiError';

export const emailSchema = z
  .string()
  .trim()
  .min(1, 'Email address is required.')
  .max(254, 'Email address must be at most 254 characters long.')
  .refine((email) => z.email().safeParse(email).success, 'Email address is not valid.');

export const newPasswordSchema = z
  .string()
  .min(1, 'Password is required.')
  .min(12, 'Password must be at least 12 characters long.')
  .max(128, 'Password must be at most 128 characters long.');

export const showApiError = <TValues extends FieldValues>(
  error: Error,
  fields: Path<TValues>[],
  setError: UseFormSetError<TValues>,
) => {
  const fieldErrors = error instanceof ApiError ? error.fieldErrors : {};
  const invalidFields = fields.filter((field) => fieldErrors[field]?.length);

  invalidFields.forEach((field) => setError(field, { message: fieldErrors[field][0] }));
  if (invalidFields.length === 0) {
    setError('root', { message: error.message });
  }
};
