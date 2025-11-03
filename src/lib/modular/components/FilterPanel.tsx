// src/lib/modular/components/FilterPanel.tsx
'use client';

import React, { useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { useFilter } from '@/lib/modular/hooks';
import { FilterPanelHeadless } from '@/lib/modular/headless';
import { FilterConfig } from '@/lib/modular/types/base.types';
import { cn } from '@/lib/utils';

export interface FilterPanelProps<T = any> {
  config: FilterConfig[];
  initialFilters?: T;
  onApply?: (filters: T) => void;
  onClose?: () => void;
  autoApply?: boolean;
  closeOnApply?: boolean;
  variant?: 'sidebar' | 'dropdown' | 'inline'; // ✅ conservado pero no desarrollado
  showApplyButton?: boolean;
  showResetButton?: boolean;
  className?: string;
}

export function FilterPanel<T extends Record<string, any>>({
  config,
  initialFilters = {} as T,
  onApply,
  onClose,
  autoApply = false,
  closeOnApply = false,
  variant = 'sidebar', // ✅ usado solo como prop sin alterar el estilo
  showApplyButton = true,
  showResetButton = true,
  className,
}: FilterPanelProps<T>) {

  const filter = useFilter<T>({
    initialFilters,
    autoApply,
    onApply: (filters) => {
      setTimeout(() => {
        onApply?.(filters);
        if (closeOnApply) onClose?.();
      }, 0);
    },
  });

  const shouldShowApplyButton = showApplyButton && !autoApply;

  const panelClasses =
    'w-full sm:w-80 max-h-[80vh] overflow-y-auto bg-white border border-gray-200 rounded-lg p-4 shadow-lg';

  return (
    <div className={cn(panelClasses, className)}>
      <FilterPanelHeadless
        filters={filter.filters}
        config={config}
        onChange={filter.updateFilter}
        onApply={filter.applyFilters}
        onReset={filter.reset}
        hasChanges={filter.hasChanges}
      >
        {({ filterGroups, actions }) => (
          <>
            {filterGroups.map((group) => (
              <div key={group.config.key} className="space-y-3">
                <h3 className="font-semibold text-sm text-foreground">{group.config.label}</h3>
                <div className="space-y-2">
                  {group.options.map(({ option, isSelected, toggle }) => (
                    <label
                      key={option.value}
                      className="flex items-center gap-2 cursor-pointer hover:bg-accent/50 p-2 rounded-md transition-colors"
                    >
                      <input
                        type={group.config.type === 'radio' ? 'radio' : 'checkbox'}
                        checked={isSelected}
                        onChange={toggle}
                        className="w-4 h-4 cursor-pointer"
                      />
                      <span className="text-sm">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}

            {(shouldShowApplyButton || showResetButton) && (
              <div className="flex gap-2 pt-4 border-t">
                {showResetButton && (
                  <Button onClick={actions.reset} variant="outline" className="flex-1">
                    <X size={16} className="mr-2" />
                    Limpiar
                  </Button>
                )}
                {shouldShowApplyButton && (
                  <Button
                    onClick={() => {
                      actions.apply();
                      if (closeOnApply) onClose?.();
                    }}
                    disabled={!actions.canApply}
                    className="flex-1"
                  >
                    Aplicar
                  </Button>
                )}
              </div>
            )}
          </>
        )}
      </FilterPanelHeadless>
    </div>
  );
}
