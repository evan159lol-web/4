// src/lib/modular/components/Pagination.tsx
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { usePagination } from '@/lib/modular/hooks';
import { PaginationHeadless } from '@/lib/modular/headless';
import { cn } from '@/lib/utils';

export interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  maxVisible?: number;
  showFirstLast?: boolean;
  showInfo?: boolean;
  variant?: 'default' | 'simple' | 'compact';
  className?: string;
}

export function Pagination({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  maxVisible = 5,
  showFirstLast = false,
  showInfo = false,
  variant = 'default',
  className,
}: PaginationProps) {
  const pagination = usePagination({
    totalItems,
    initialPage: currentPage,
    initialPageSize: pageSize,
  });

  if (variant === 'simple') {
    return (
      <div className={cn('flex items-center justify-between', className)}>
        <Button
          onClick={pagination.prevPage}
          disabled={!pagination.hasPrev}
          variant="outline"
          size="sm"
        >
          <ChevronLeft size={16} className="mr-1" />
          Anterior
        </Button>

        <span className="text-sm text-muted-foreground">
          Página {pagination.currentPage} de {pagination.totalPages}
        </span>

        <Button
          onClick={pagination.nextPage}
          disabled={!pagination.hasNext}
          variant="outline"
          size="sm"
        >
          Siguiente
          <ChevronRight size={16} className="ml-1" />
        </Button>
      </div>
    );
  }

  return (
    <PaginationHeadless
      currentPage={pagination.currentPage}
      totalPages={pagination.totalPages}
      onPageChange={onPageChange}
      hasNext={pagination.hasNext}
      hasPrev={pagination.hasPrev}
      maxVisible={maxVisible}
    >
      {({ pages, navigation, state }) => (
        <div className={cn('space-y-2', className)}>
          {showInfo && (
            <div className="text-sm text-muted-foreground text-center">
              Mostrando {pagination.startIndex} - {pagination.endIndex} de {totalItems} resultados
            </div>
          )}

          <div className="flex items-center justify-center gap-1">
            {showFirstLast && (
              <Button
                onClick={navigation.firstPage}
                disabled={state.isFirstPage}
                variant="outline"
                size="icon"
              >
                <ChevronsLeft size={16} />
              </Button>
            )}

            <Button
              onClick={navigation.prevPage}
              disabled={state.hasPrev}
              variant="outline"
              size="icon"
            >
              <ChevronLeft size={16} />
            </Button>

            {pages.map((page, idx) =>
              page === 'ellipsis' ? (
                <span key={`ellipsis-${idx}`} className="px-2">
                  ...
                </span>
              ) : (
                <Button
                  key={page}
                  onClick={() => navigation.goToPage(page)}
                  variant={page === pagination.currentPage ? 'default' : 'outline'}
                  size="icon"
                >
                  {page}
                </Button>
              ),
            )}

            <Button
              onClick={navigation.nextPage}
              disabled={!state.hasNext}
              variant="outline"
              size="icon"
            >
              <ChevronRight size={16} />
            </Button>

            {showFirstLast && (
              <Button
                onClick={navigation.lastPage}
                disabled={state.isLastPage}
                variant="outline"
                size="icon"
              >
                <ChevronsRight size={16} />
              </Button>
            )}
          </div>
        </div>
      )}
    </PaginationHeadless>
  );
}
