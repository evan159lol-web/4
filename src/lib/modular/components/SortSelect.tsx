// src/lib/modular/components/SortSelect.tsx
'use client';

import React from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useSort } from '@/lib/modular/hooks';
import { SortSelectHeadless } from '@/lib/modular/headless';
import { SortOption } from '@/lib/modular/types/base.types';
import { cn } from '@/lib/utils';

export interface SortSelectProps {
  options: SortOption[];
  value?: string;
  onChange: (value: string) => void;
  variant?: 'dropdown' | 'select' | 'button-group';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  showIcon?: boolean;
  className?: string;
}

export const SortSelect = React.forwardRef<HTMLDivElement, SortSelectProps>(
  (
    {
      options,
      value,
      onChange,
      variant = 'dropdown',
      size = 'md',
      label = 'Ordenar por',
      showIcon = true,
      className,
    },
    ref,
  ) => {
    const sort = useSort({
      initialSort: value || options[0]?.value || '',
      options,
      onChange,
    });

    const sizeClasses = {
      sm: 'h-8 text-sm',
      md: 'h-10 text-base',
      lg: 'h-12 text-lg',
    };

    const currentSize = sizeClasses[size];

    // map our size prop ('sm' | 'md' | 'lg') to the Button size prop ('default' | 'sm' | 'lg')
    const buttonSize = (size === 'md' ? 'default' : size) as 'default' | 'sm' | 'lg';

    // Variant: Dropdown Menu
    if (variant === 'dropdown') {
      return (
        <SortSelectHeadless value={sort.value} options={sort.options} onChange={sort.setValue}>
          {({ currentOption, options: sortOptions }) => (
            <div ref={ref} className={cn('flex items-center gap-2', className)}>
              {label && <span className="text-sm text-muted-foreground">{label}:</span>}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className={cn('gap-2', currentSize)}>
                    {showIcon && <ArrowUpDown size={16} />}
                    <span>{currentOption?.label || 'Seleccionar'}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {sortOptions.map(({ option, isSelected, select }) => (
                    <DropdownMenuItem
                      key={option.value}
                      onClick={select}
                      className={cn('cursor-pointer', isSelected && 'bg-accent font-semibold')}
                    >
                      {option.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
        </SortSelectHeadless>
      );
    }

    // Variant: Select
    if (variant === 'select') {
      return (
        <div ref={ref} className={cn('flex items-center gap-2', className)}>
          {label && <span className="text-sm text-muted-foreground">{label}:</span>}
          <Select value={sort.value} onValueChange={sort.setValue}>
            <SelectTrigger className={cn('w-[200px]', currentSize)}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      );
    }

    // Variant: Button Group
    if (variant === 'button-group') {
      return (
        <SortSelectHeadless value={sort.value} options={sort.options} onChange={sort.setValue}>
          {({ options: sortOptions }) => (
            <div ref={ref} className={cn('space-y-2', className)}>
              {label && <span className="text-sm font-medium text-muted-foreground">{label}</span>}
              <div className="flex flex-wrap gap-2">
                {sortOptions.map(({ option, isSelected, select }) => (
                  <Button
                    key={option.value}
                    onClick={select}
                    variant={isSelected ? 'default' : 'outline'}
                    size={buttonSize}
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </SortSelectHeadless>
      );
    }

    return null;
  },
);

SortSelect.displayName = 'SortSelect';

/**
 * SortButton - Botón simple de ordenamiento con dirección
 * Útil para ordenar columnas de tablas
 */
export interface SortButtonProps {
  /** Label del botón */
  label: string;
  /** Dirección actual: 'asc', 'desc', o null */
  direction: 'asc' | 'desc' | null;
  /** Callback al hacer clic */
  onClick: () => void;
  /** Clases CSS adicionales */
  className?: string;
}

export const SortButton = React.forwardRef<HTMLButtonElement, SortButtonProps>(
  ({ label, direction, onClick, className }, ref) => {
    return (
      <Button
        ref={ref}
        onClick={onClick}
        variant="ghost"
        className={cn('gap-1 font-semibold', className)}
      >
        {label}
        {direction === 'asc' && <ArrowUp size={16} />}
        {direction === 'desc' && <ArrowDown size={16} />}
        {!direction && <ArrowUpDown size={16} className="opacity-50" />}
      </Button>
    );
  },
);

SortButton.displayName = 'SortButton';
