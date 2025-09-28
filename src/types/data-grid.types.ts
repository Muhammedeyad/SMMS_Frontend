import type {
  DataGridProps,
  GridColDef,
  GridPaginationModel,
  GridRowSelectionModel,
} from '@mui/x-data-grid';

export type DataGridTableProps<T extends object> = {
  columns: GridColDef[];
  rows: ReadonlyArray<T>;
  height?: number;
  enablePagination?: boolean;
  serverSide?: boolean;
  paginationModel?: GridPaginationModel;
  onPaginationModelChange?: (model: GridPaginationModel) => void;
  rowCount?: number;
  pageSizeOptions?: number[];
  checkboxSelection?: boolean;
  rowSelectionModel?: GridRowSelectionModel;
  onRowSelectionModelChange?: (selectionModel: GridRowSelectionModel) => void;
  props?: Partial<DataGridProps>;
};
