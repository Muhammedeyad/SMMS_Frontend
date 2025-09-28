import { useEffect, useState } from 'react';
import DataGridTable from '../../../components/data-grid/DataGridTable';
import type { GridColDef } from '@mui/x-data-grid';
import { useDispatch } from 'react-redux';
import { setHeader } from '../../../store/slices/headerSlice';
import { HiMiniUserGroup } from 'react-icons/hi2';
import SearchBar from '../../../components/common/search-bar/SearchBar';
import AdminActionsHeader from '../../../components/header/AdminActionsHeader';
import UserModal from '../../../components/common/modal/UserModal';
import type { UserFormData } from '../../../types/common.types';
import { FaEdit } from 'react-icons/fa';
const UserList = () => {
  const dispatch = useDispatch();
  const [query, setQuery] = useState('');
  const [filterValue, setFilterValue] = useState('active');
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<
    (UserFormData & { id: number }) | null
  >(null);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  useEffect(() => {
    dispatch(
      setHeader({
        title: 'User',
        icon: <HiMiniUserGroup className="text-2xl rounded-full" />,
        description: 'Manage your Users Information',
        additionalContent: (
          <div className="w-full max-w-xs">
            <SearchBar
              placeholder="Search by User Name,ID"
              value={query}
              onChange={setQuery}
              onSearch={(val) => setQuery(val)}
            />
          </div>
        ),
      })
    );
  }, [dispatch, query]);
  const columns: GridColDef[] = [
    { field: 'id', headerName: 'User ID', width: 110 },
    { field: 'name', headerName: 'User Name', width: 180, flex: 1 },
    { field: 'branch', headerName: 'Branch ID', width: 130 },
    {
      field: 'lastLogin',
      headerName: 'Last Login',
      width: 160,
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 140,
      renderCell: (params) => {
        const isActive = String(params.value).toLowerCase() === 'active';
        const color = isActive ? 'bg-green-500' : 'bg-red-500';
        const textColor = isActive ? 'text-green-600' : 'text-red-600';
        return (
          <span className={`flex items-center ${textColor}`}>
            <span
              className={`inline-block w-2 h-2 rounded-full mr-2 ${color}`}
            />
            {params.value}
          </span>
        );
      },
    },
    {
      field: 'action',
      headerName: 'Actions',
      width: 110,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <button
          type="button"
          className="p-1.5 rounded hover:bg-gray-100 text-orange-600 cursor-pointer"
          onClick={() => {
            setModalMode('edit');
            setSelectedUser(params.row);
            setIsUserModalOpen(true);
          }}
          aria-label="Edit user"
        >
          <FaEdit size={18} />
        </button>
      ),
    },
  ];
  const allRows = [
    {
      id: 1,
      name: 'John Doe',
      username: 'john.doe',
      branch: '1',
      branchName: 'Chennai Branch',
      branchId: '1',
      userRole: 'admin',
      lastLogin: '2021-01-01',
      status: 'Active',
      action: 'Edit',
    },
    {
      id: 2,
      name: 'Jane Doe',
      username: 'jane.doe',
      branch: '2',
      branchName: 'Mumbai Branch',
      branchId: '2',
      userRole: 'staff',
      lastLogin: '2021-01-01',
      status: 'Inactive',
      action: 'Edit',
    },
  ];

  // Filter rows based on selected filter value
  const filteredRows = allRows.filter((row) => {
    const statusMatch =
      filterValue === 'all' ||
      row.status.toLowerCase() === filterValue.toLowerCase();
    return statusMatch;
  });

  const handleUserSubmit = (userData: UserFormData) => {
    if (modalMode === 'add') {
      console.log('Adding new user:', userData);
    } else {
      console.log('Updating user:', userData);
    }
  };

  return (
    <div className="min-w-0">
      <hr className="border-gray-300 mb-6" />
      <AdminActionsHeader
        filter={{
          labelText: 'Filter',
          options: [
            { label: 'All', value: 'all' },
            { label: 'Active', value: 'active' },
            { label: 'Inactive', value: 'inactive' },
          ],
          value: filterValue,
          onChange: (value) => {
            setFilterValue(value);
          },
          className: 'text-white px-4',
        }}
        action={{
          label: 'New User',
          onClick: () => {
            setModalMode('add');
            setSelectedUser(null);
            setIsUserModalOpen(true);
          },
          className: 'bg-orange-600 text-white px-4',
        }}
      />
      <div className="mt-4 md:mt-6 h-[500px]">
        <DataGridTable
          columns={columns}
          rows={filteredRows}
          enablePagination={false}
          checkboxSelection={false}
          serverSide={true}
          rowCount={filteredRows.length}
          paginationModel={{
            page: 0,
            pageSize: 10,
          }}
          pageSizeOptions={[10, 25, 50, 100]}
        />
      </div>

      <UserModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        onSubmit={handleUserSubmit}
        userData={selectedUser}
        mode={modalMode}
      />
    </div>
  );
};

export default UserList;
