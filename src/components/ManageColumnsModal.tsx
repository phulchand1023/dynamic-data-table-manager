'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControlLabel,
  Checkbox,
  TextField,
  Box,
  Typography,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { updateColumnVisibility, addColumn } from '@/features/table/tableSlice';
import { Column } from '@/features/table/types';

interface ManageColumnsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ManageColumnsModal({ open, onClose }: ManageColumnsModalProps) {
  const dispatch = useDispatch();
  const { columns } = useSelector((state: RootState) => state.table);
  
  const [newColumn, setNewColumn] = useState({
    label: '',
    type: 'string' as 'string' | 'number' | 'email',
  });

  const handleVisibilityChange = (columnId: string, visible: boolean) => {
    dispatch(updateColumnVisibility({ id: columnId, visible }));
  };

  const handleAddColumn = () => {
    if (!newColumn.label.trim()) return;

    const column: Column = {
      id: newColumn.label.toLowerCase().replace(/\s+/g, '_'),
      label: newColumn.label,
      visible: true,
      sortable: true,
      type: newColumn.type,
    };

    dispatch(addColumn(column));
    setNewColumn({ label: '', type: 'string' });
  };

  const handleClose = () => {
    setNewColumn({ label: '', type: 'string' });
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Manage Columns</DialogTitle>
      <DialogContent>
        <Box mb={3}>
          <Typography variant="h6" gutterBottom>
            Column Visibility
          </Typography>
          {columns.map((column) => (
            <FormControlLabel
              key={column.id}
              control={
                <Checkbox
                  checked={column.visible}
                  onChange={(e) => handleVisibilityChange(column.id, e.target.checked)}
                />
              }
              label={column.label}
            />
          ))}
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box>
          <Typography variant="h6" gutterBottom>
            Add New Column
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-end' }}>
            <TextField
              label="Column Name"
              value={newColumn.label}
              onChange={(e) => setNewColumn({ ...newColumn, label: e.target.value })}
              sx={{ flexGrow: 1 }}
            />
            <FormControl sx={{ minWidth: 120 }}>
              <InputLabel>Type</InputLabel>
              <Select
                value={newColumn.type}
                label="Type"
                onChange={(e) => setNewColumn({ ...newColumn, type: e.target.value as any })}
              >
                <MenuItem value="string">Text</MenuItem>
                <MenuItem value="number">Number</MenuItem>
                <MenuItem value="email">Email</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleAddColumn}
              disabled={!newColumn.label.trim()}
            >
              Add
            </Button>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}