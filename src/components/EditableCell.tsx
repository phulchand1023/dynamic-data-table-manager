'use client';

import { useState, useEffect } from 'react';
import { TextField, IconButton, Box } from '@mui/material';
import { Save, Cancel } from '@mui/icons-material';

interface EditableCellProps {
  value: any;
  type: 'string' | 'number' | 'email';
  onSave: (value: any) => void;
  onCancel: () => void;
}

export default function EditableCell({ value, type, onSave, onCancel }: EditableCellProps) {
  const [editValue, setEditValue] = useState(String(value || ''));
  const [error, setError] = useState('');

  useEffect(() => {
    setEditValue(String(value || ''));
  }, [value]);

  const validateValue = (val: string) => {
    switch (type) {
      case 'number':
        if (val && isNaN(Number(val))) {
          return 'Must be a valid number';
        }
        break;
      case 'email':
        if (val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          return 'Must be a valid email';
        }
        break;
    }
    return '';
  };

  const handleSave = () => {
    const validationError = validateValue(editValue);
    if (validationError) {
      setError(validationError);
      return;
    }

    let processedValue: any = editValue;
    if (type === 'number' && editValue) {
      processedValue = Number(editValue);
    }

    onSave(processedValue);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      onCancel();
    }
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 200 }}>
      <TextField
        value={editValue}
        onChange={(e) => {
          setEditValue(e.target.value);
          setError('');
        }}
        onKeyDown={handleKeyPress}
        error={!!error}
        helperText={error}
        size="small"
        autoFocus
        sx={{ flexGrow: 1 }}
      />
      <IconButton size="small" color="primary" onClick={handleSave}>
        <Save />
      </IconButton>
      <IconButton size="small" onClick={onCancel}>
        <Cancel />
      </IconButton>
    </Box>
  );
}