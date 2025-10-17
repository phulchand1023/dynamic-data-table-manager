import { TableRow, SortConfig } from '@/features/table/types';

export const sortData = (data: TableRow[], sortConfig: SortConfig | null): TableRow[] => {
  if (!sortConfig) return data;
  
  return [...data].sort((a, b) => {
    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];
    
    if (aValue < bValue) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (aValue > bValue) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });
};

export const filterData = (data: TableRow[], searchTerm: string): TableRow[] => {
  if (!searchTerm) return data;
  
  const lowercaseSearch = searchTerm.toLowerCase();
  return data.filter(row =>
    Object.values(row).some(value =>
      String(value).toLowerCase().includes(lowercaseSearch)
    )
  );
};

export const paginateData = (data: TableRow[], page: number, rowsPerPage: number): TableRow[] => {
  const startIndex = page * rowsPerPage;
  return data.slice(startIndex, startIndex + rowsPerPage);
};