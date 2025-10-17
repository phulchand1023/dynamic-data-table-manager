'use client';

import { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  IconButton,
  Tooltip,
  Stack,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Search,
  ViewColumn,
  Upload,
  Download,
  DarkMode,
  LightMode,
} from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { setSearchTerm } from '@/features/table/tableSlice';
import { toggleTheme } from '@/features/theme/themeSlice';
import { exportToCSV, parseCSV } from '@/utils/csvUtils';
import { filterData, sortData } from '@/utils/tableUtils';
import ManageColumnsModal from './ManageColumnsModal';
import CSVImportModal from './CSVImportModal';

export default function TableControls() {
  const dispatch = useDispatch();
  const { data, columns, searchTerm, sortConfig } = useSelector((state: RootState) => state.table);
  const { mode } = useSelector((state: RootState) => state.theme);
  
  const [showColumnsModal, setShowColumnsModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [notification, setNotification] = useState<{ message: string; severity: 'success' | 'error' } | null>(null);

  const handleExport = () => {
    try {
      const filteredData = filterData(data, searchTerm);
      const sortedData = sortData(filteredData, sortConfig);
      exportToCSV(sortedData, columns);
      setNotification({ message: 'Data exported successfully!', severity: 'success' });
    } catch (error) {
      setNotification({ message: 'Export failed. Please try again.', severity: 'error' });
    }
  };

  return (
    <>
      <Box mb={3}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
          <TextField
            placeholder="Search across all fields..."
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            InputProps={{
              startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
            }}
            sx={{ flexGrow: 1, minWidth: 300 }}
          />
          
          <Stack direction="row" spacing={1}>
            <Tooltip title="Manage Columns">
              <IconButton onClick={() => setShowColumnsModal(true)}>
                <ViewColumn />
              </IconButton>
            </Tooltip>
            
            <Tooltip title="Import CSV">
              <IconButton onClick={() => setShowImportModal(true)}>
                <Upload />
              </IconButton>
            </Tooltip>
            
            <Tooltip title="Export CSV">
              <IconButton onClick={handleExport}>
                <Download />
              </IconButton>
            </Tooltip>
            
            <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
              <IconButton onClick={() => dispatch(toggleTheme())}>
                {mode === 'light' ? <DarkMode /> : <LightMode />}
              </IconButton>
            </Tooltip>
          </Stack>
        </Stack>
      </Box>

      <ManageColumnsModal
        open={showColumnsModal}
        onClose={() => setShowColumnsModal(false)}
      />
      
      <CSVImportModal
        open={showImportModal}
        onClose={() => setShowImportModal(false)}
        onSuccess={(message) => setNotification({ message, severity: 'success' })}
        onError={(message) => setNotification({ message, severity: 'error' })}
      />

      {notification && (
        <Snackbar
          open={true}
          autoHideDuration={4000}
          onClose={() => setNotification(null)}
        >
          <Alert severity={notification.severity} onClose={() => setNotification(null)}>
            {notification.message}
          </Alert>
        </Snackbar>
      )}
    </>
  );
}