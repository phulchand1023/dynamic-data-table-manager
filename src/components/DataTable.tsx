'use client';

import { useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  IconButton,
  Tooltip,
  TableSortLabel,
  Box,
  Typography,
} from '@mui/material';
import { Edit, Delete, Save, Cancel } from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import {
  setSortConfig,
  setCurrentPage,
  toggleEditingRow,
  updateRow,
  deleteRow,
  clearEditingRows,
} from '@/features/table/tableSlice';
import { filterData, sortData, paginateData } from '@/utils/tableUtils';
import EditableCell from './EditableCell';
import DeleteConfirmDialog from './DeleteConfirmDialog';
import { useState } from 'react';

export default function DataTable() {
  const dispatch = useDispatch();
  const { data, columns, searchTerm, sortConfig, currentPage, rowsPerPage, editingRows } = useSelector(
    (state: RootState) => state.table
  );
  
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; rowId: string | null }>({
    open: false,
    rowId: null,
  });

  const visibleColumns = columns.filter(col => col.visible);

  const processedData = useMemo(() => {
    let filtered = filterData(data, searchTerm);
    let sorted = sortData(filtered, sortConfig);
    return sorted;
  }, [data, searchTerm, sortConfig]);

  const paginatedData = useMemo(() => {
    return paginateData(processedData, currentPage, rowsPerPage);
  }, [processedData, currentPage, rowsPerPage]);

  const handleSort = (columnId: string) => {
    const column = columns.find(col => col.id === columnId);
    if (!column?.sortable) return;

    const isAsc = sortConfig?.key === columnId && sortConfig.direction === 'asc';
    dispatch(setSortConfig({
      key: columnId,
      direction: isAsc ? 'desc' : 'asc',
    }));
  };

  const handlePageChange = (event: unknown, newPage: number) => {
    dispatch(setCurrentPage(newPage));
  };

  const handleEdit = (rowId: string) => {
    dispatch(toggleEditingRow(rowId));
  };

  const handleSave = (rowId: string, newData: any) => {
    dispatch(updateRow({ id: rowId, data: newData }));
    dispatch(toggleEditingRow(rowId));
  };

  const handleCancel = (rowId: string) => {
    dispatch(toggleEditingRow(rowId));
  };

  const handleDelete = (rowId: string) => {
    setDeleteDialog({ open: true, rowId });
  };

  const confirmDelete = () => {
    if (deleteDialog.rowId) {
      dispatch(deleteRow(deleteDialog.rowId));
      setDeleteDialog({ open: false, rowId: null });
    }
  };

  if (processedData.length === 0 && searchTerm) {
    return (
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">
          No results found for "{searchTerm}"
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Try adjusting your search terms
        </Typography>
      </Paper>
    );
  }

  return (
    <>
      <TableContainer component={Paper} sx={{ mb: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              {visibleColumns.map((column) => (
                <TableCell key={column.id}>
                  {column.sortable ? (
                    <TableSortLabel
                      active={sortConfig?.key === column.id}
                      direction={sortConfig?.key === column.id ? sortConfig.direction : 'asc'}
                      onClick={() => handleSort(column.id)}
                    >
                      {column.label}
                    </TableSortLabel>
                  ) : (
                    column.label
                  )}
                </TableCell>
              ))}
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.map((row) => {
              const isEditing = editingRows.has(row.id);
              return (
                <TableRow key={row.id} hover>
                  {visibleColumns.map((column) => (
                    <TableCell key={column.id}>
                      {isEditing ? (
                        <EditableCell
                          value={row[column.id]}
                          type={column.type}
                          onSave={(value) => handleSave(row.id, { [column.id]: value })}
                          onCancel={() => handleCancel(row.id)}
                        />
                      ) : (
                        String(row[column.id] || '')
                      )}
                    </TableCell>
                  ))}
                  <TableCell align="right">
                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                      {isEditing ? (
                        <>
                          <Tooltip title="Save">
                            <IconButton size="small" color="primary">
                              <Save />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Cancel">
                            <IconButton size="small" onClick={() => handleCancel(row.id)}>
                              <Cancel />
                            </IconButton>
                          </Tooltip>
                        </>
                      ) : (
                        <>
                          <Tooltip title="Edit">
                            <IconButton size="small" onClick={() => handleEdit(row.id)}>
                              <Edit />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton size="small" color="error" onClick={() => handleDelete(row.id)}>
                              <Delete />
                            </IconButton>
                          </Tooltip>
                        </>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={processedData.length}
        page={currentPage}
        onPageChange={handlePageChange}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[]}
      />

      <DeleteConfirmDialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, rowId: null })}
        onConfirm={confirmDelete}
      />
    </>
  );
}