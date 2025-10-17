'use client';

import { Container, Typography, Box } from '@mui/material';
import DataTable from '@/components/DataTable';
import TableControls from '@/components/TableControls';

export default function Home() {
  return (
    <Container maxWidth="xl" className="py-8">
      <Box mb={4}>
        <Typography variant="h3" component="h1" gutterBottom>
          Dynamic Data Table Manager
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Manage, import, export, and customize your data tables
        </Typography>
      </Box>
      
      <TableControls />
      <DataTable />
    </Container>
  );
}