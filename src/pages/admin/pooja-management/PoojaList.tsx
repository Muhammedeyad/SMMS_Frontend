import { useEffect } from 'react';
import DataGridTable from '../../../components/data-grid/DataGridTable';
import type { GridColDef } from '@mui/x-data-grid';
import { HiMiniFire } from 'react-icons/hi2';
import { setHeader } from '../../../store/slices/headerSlice';
import { useDispatch } from 'react-redux';

const PoojaList = () => {
  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 100 },
    { field: 'name', headerName: 'Name', width: 150 },
    { field: 'email', headerName: 'Email', width: 150 },
  ];
  const rows = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
    { id: 2, name: 'Jane Doe', email: 'jane.doe@example.com' },
  ];
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(
      setHeader({
        icon: <HiMiniFire className="text-2xl rounded-full" />,
        title: 'Pooja Management',
        description: 'Manage your Pooja Information',
        additionalContent: null,
      })
    );
  }, [dispatch]);
  return (
    <div className="min-w-0">
      <div className="py-4 flex justify-between"></div>
      <DataGridTable
        columns={columns}
        enablePagination={false}
        checkboxSelection={true}
        rows={rows}
      />
    </div>
  );
};

export default PoojaList;