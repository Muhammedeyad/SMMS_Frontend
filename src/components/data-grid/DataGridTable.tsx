import { Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import type { DataGridTableProps } from '../../types/data-grid.types';
import { DataGridStyles } from './data-grid.styles';

const DataGridTable = <T extends object>({
  columns,
  rows,
  height,
  enablePagination = true,
  serverSide = false,
  paginationModel,
  onPaginationModelChange,
  rowCount,
  pageSizeOptions = [5, 10, 25, 50],
  checkboxSelection = false,
  rowSelectionModel,
  onRowSelectionModelChange,
  props,
}: DataGridTableProps<T>) => {
  return (
    <Box
      sx={{
        height,
        width: '100%',
        maxWidth: '100%',
        minWidth: 0,
      }}
    >
      <DataGrid
        classes={DataGridStyles}
        columns={columns}
        rows={rows}
        paginationMode={serverSide ? 'server' : 'client'}
        rowCount={serverSide ? rowCount : undefined}
        paginationModel={paginationModel}
        onPaginationModelChange={onPaginationModelChange}
        pageSizeOptions={pageSizeOptions}
        checkboxSelection={checkboxSelection}
        rowSelectionModel={rowSelectionModel}
        onRowSelectionModelChange={onRowSelectionModelChange}
        disableRowSelectionOnClick
        disableColumnResize
        hideFooterPagination={!enablePagination}
        hideFooterSelectedRowCount
        sx={{
          width: '100% !important',
          maxWidth: '100% !important',
          minWidth: 0,
          '& .MuiDataGrid-columnHeaders .MuiDataGrid-filler': {
            backgroundColor: '#e5e7eb',
          },
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: '#f8f9fa',
          },
          '& .MuiDataGrid-cell': {
            borderRight: '1px solid #e0e0e0',
          },
          '& .MuiDataGrid-columnHeaders .MuiDataGrid-columnHeader': {
            borderRight: '1px solid #e0e0e0',
          },
          '& .MuiDataGrid-scrollbar.MuiDataGrid-scrollbar--horizontal': {
            height: 12,
            backgroundColor: 'var(--shade-gray)',
            '& .MuiDataGrid-scrollbarThumb': {
              backgroundColor: 'var(--primary-color)',
              borderRadius: 6,
            },
            '&:hover .MuiDataGrid-scrollbarThumb': {
              backgroundColor: 'var(--primary-color)',
            },
          },
        }}
        {...props}
      />
    </Box>
  );
};

export default DataGridTable;
