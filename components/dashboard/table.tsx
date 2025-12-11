// File: components/dashboard/table.tsx
// Created: 2024-12-10
// Version: 1.0.0
// Last Version: N/A
// RelationFlips™ - Dashboard Table Component

import * as React from 'react';
import { cn } from '@/lib/utils';

const Table = React.forwardRef<
  HTMLTableElement,
  React.HTMLAttributes<HTMLTableElement>
>(({ className, ...props }, ref) => (
  <table
    ref={ref}
    className={cn('w-full border-collapse text-sm', className)}
    {...props}
  />
));
Table.displayName = 'Table';

const TableHead = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead ref={ref} className={cn('border-b border-gray-200', className)} {...props} />
));
TableHead.displayName = 'TableHead';

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody ref={ref} className={cn('divide-y divide-gray-100', className)} {...props} />
));
TableBody.displayName = 'TableBody';

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement> & { href?: string }
>(({ className, href, ...props }, ref) => {
  const Comp = href ? 'a' : 'tr';
  return (
    <Comp
      ref={ref as any}
      href={href}
      className={cn(
        href && 'cursor-pointer hover:bg-gray-50 transition-colors',
        className
      )}
      {...props}
    />
  );
});
TableRow.displayName = 'TableRow';

const TableHeader = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(
      'px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider',
      className
    )}
    {...props}
  />
));
TableHeader.displayName = 'TableHeader';

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn('px-4 py-3 text-sm text-gray-900', className)}
    {...props}
  />
));
TableCell.displayName = 'TableCell';

export { Table, TableHead, TableBody, TableRow, TableHeader, TableCell };
