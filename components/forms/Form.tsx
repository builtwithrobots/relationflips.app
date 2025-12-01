// File: components/forms/Form.tsx
// Created: 2024-12-01
// Version: 1.0.0
// RelationFlips™ - Form wrapper component with validation

'use client';

import { ReactNode } from 'react';
import { useForm, FormProvider, UseFormReturn, FieldValues } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

interface FormProps<T extends FieldValues> {
  schema: z.ZodType<T>;
  onSubmit: (data: T) => void | Promise<void>;
  defaultValues?: Partial<T>;
  children: (methods: UseFormReturn<T>) => ReactNode;
  className?: string;
}

export function Form<T extends FieldValues>({
  schema,
  onSubmit,
  defaultValues,
  children,
  className,
}: FormProps<T>) {
  const methods = useForm<T>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues as any,
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className={className}>
        {children(methods)}
      </form>
    </FormProvider>
  );
}

// Form Field component for use with ValidatedInput
interface FormFieldProps {
  name: string;
  render: (field: any, error?: string) => ReactNode;
}

export function FormField({ name, render }: FormFieldProps) {
  const { register, formState: { errors } } = useForm();
  const error = errors[name]?.message as string | undefined;

  return render(register(name), error);
}
