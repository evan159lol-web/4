// src/lib/modular/components/PageSizeSelector.tsx
'use client';

import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Listbox, Transition } from '@headlessui/react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface PageSizeSelectorProps {
  value: number;
  onChange: (value: number) => void;
  options?: number[];
  label?: string;
  variant?: 'select' | 'buttons';
  className?: string;
}

export function PageSizeSelector({
  value,
  onChange,
  options = [10, 20, 50, 100],
  label = 'Mostrar',
  variant = 'select',
  className,
}: PageSizeSelectorProps) {
  if (variant === 'buttons') {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        <span className="text-sm text-muted-foreground">{label}:</span>
        <div className="flex gap-1">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => onChange(option)}
              className={cn(
                'px-3 py-1 text-sm rounded-md transition-colors',
                value === option
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary hover:bg-secondary/80',
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className="text-sm text-muted-foreground">{label}:</span>
      <Select value={String(value)} onValueChange={(v) => onChange(Number(v))}>
        <SelectTrigger className="w-[80px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option} value={String(option)}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <span className="text-sm text-muted-foreground">por página</span>
    </div>
  );
}

export interface PageSizeSelectorHeadlessUIProps {
  value: number;
  onChange: (value: number) => void;
  options?: number[];
  label?: string;
  className?: string;
}

export function PageSizeSelectorHeadlessUI({
  value,
  onChange,
  options = [10, 20, 50, 100],
  label = 'Mostrar',
  className,
}: PageSizeSelectorHeadlessUIProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className="text-sm text-muted-foreground">{label}:</span>
      <Listbox value={value} onChange={onChange}>
        <div className="relative">
          <Listbox.Button className="relative w-20 cursor-pointer border border-input rounded-md bg-background px-3 py-2 text-left text-sm shadow-sm hover:bg-accent/50 transition-colors">
            {value}
            <span className="absolute inset-y-0 right-0 flex items-center pr-2">
              <ChevronDown size={16} className="text-muted-foreground" />
            </span>
          </Listbox.Button>

          <Transition
            as={React.Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Listbox.Options className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md bg-popover border shadow-lg focus:outline-none">
              {options.map((option) => (
                <Listbox.Option
                  key={option}
                  value={option}
                  className={({ active, selected }) =>
                    cn(
                      'cursor-pointer select-none px-3 py-2 text-sm',
                      active && 'bg-accent',
                      selected && 'font-semibold',
                    )
                  }
                >
                  {option}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Transition>
        </div>
      </Listbox>
      <span className="text-sm text-muted-foreground">por página</span>
    </div>
  );
}
