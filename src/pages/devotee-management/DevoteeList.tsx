import React, { useState, useEffect } from 'react';
import type { GridColDef } from '@mui/x-data-grid';
import DataGridTable from '../../components/data-grid/DataGridTable';
import {
  getAllDevotees,
  searchDevotees,
} from '../../services/devotee-registration';
import { apiHandler } from '../../utils/api-handler';
import type { DevoteeListItem } from '../../services/devotee-registration';
import { useDispatch } from 'react-redux';
import { setHeader } from '../../store/slices/headerSlice';
import { HiMiniUserGroup } from 'react-icons/hi2';
import SearchBar from '../../components/common/search-bar/SearchBar';
import AdminActionsHeader from '../../components/header/AdminActionsHeader';
import { statusFilterOptions } from '../../constants/options';
import { useNavigate } from 'react-router-dom';
import LoadingSpinner from '../../components/common/loaders/LoadingSpinner';
import FormErrorText from '../../components/common/form/FormErrorText';
import { pathname } from '../../constants/common-constants';
import { resetAll } from '../../store/slices/devotee-registration-slice';
import { TbEdit } from 'react-icons/tb';

const DevoteeList: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [devotees, setDevotees] = useState<DevoteeListItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const fetchDevotees = async () => {
    const response = await apiHandler(() => getAllDevotees(), {
      onLoadingChange: setLoading,
      onError: (message) => {
        setError(message);
      },
    });

    setDevotees(response.devotees);
  };

  const columns: GridColDef[] = [
    {
      field: 'id',
      headerName: 'Devotee ID',
      flex: 0.8,
      minWidth: 100,
      renderCell: (params) => (
        <span className="text-orange-600 font-medium">
          {String(params.value)}
        </span>
      ),
    },
    {
      field: 'devotee_name',
      headerName: 'Name',
      flex: 1.2,
      minWidth: 120,
    },
    {
      field: 'date_of_birth',
      headerName: 'DOB',
      flex: 0.8,
      minWidth: 100,
      renderCell: (params) => {
        if (!params.value) return '-';
        const date = new Date(params.value);
        return date.toLocaleDateString('en-GB'); // DD/MM/YYYY format
      },
    },
    {
      field: 'mobile_number_1',
      headerName: 'Mobile No.',
      flex: 1,
      minWidth: 120,
    },
    {
      field: 'email',
      headerName: 'Email Address',
      flex: 1.5,
      minWidth: 150,
    },
    {
      field: 'address',
      headerName: 'Address',
      flex: 1,
      minWidth: 100,
      renderCell: (params) => {
        return params.value?.city || '-';
      },
    },
    {
      field: 'is_active',
      headerName: 'Status',
      flex: 0.8,
      minWidth: 100,
      renderCell: (params) => (
        <div className="flex h-full items-center justify-center gap-1">
          <div
            className={`w-2 h-2 rounded-full ${
              params.value === 1 ? 'bg-green-500' : 'bg-red-500'
            }`}
          />
          <span
            className={`text-sm font-medium ${
              params.value === 1 ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {params.value === 1 ? 'Active' : 'Inactive'}
          </span>
        </div>
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 0.6,
      minWidth: 80,
      sortable: false,
      renderCell: (params) => (
        <span className="flex items-center justify-center h-full">
          <TbEdit
            size={20}
            className="cursor-pointer"
            onClick={() => handleEdit(params.row.id)}
          />
        </span>
      ),
    },
  ];

  const handleEdit = (devoteeId: number) => {
    navigate(`${pathname.DEVOTEE.UPDATE_BY_BRANCH_FORM}${devoteeId}`);
  };

  // Filter and search logic
  const filteredDevotees = devotees?.filter((devotee) => {
    // Status filter
    const statusMatch =
      statusFilter === 'all' ||
      (statusFilter === 'active' && devotee.is_active === 1) ||
      (statusFilter === 'inactive' && devotee.is_active === 0);

    // Search filter
    const searchMatch =
      !searchTerm ||
      devotee.devotee_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      devotee.id.toString().includes(searchTerm) ||
      devotee.date_of_birth.includes(searchTerm) ||
      devotee.mobile_number_1.includes(searchTerm) ||
      devotee.email.toLowerCase().includes(searchTerm.toLowerCase());

    return statusMatch && searchMatch;
  });

  const handleSearch = async (searchTerm: string, signal?: AbortSignal) => {
    setSearchTerm(searchTerm);
    const response = await apiHandler(
      () => searchDevotees(searchTerm, { signal }),
      {
        onLoadingChange: setLoading,
        onError: (message) => {
          setError(message);
        },
      }
    );
    setDevotees(response.devotees);
  };

  useEffect(() => {
    dispatch(
      setHeader({
        title: 'Devotee Management',
        icon: <HiMiniUserGroup className="text-2xl rounded-full" />,
        description: 'Manage your Devotee Information',
        additionalContent: (
          <div className="w-full max-w-sm">
            <SearchBar
              placeholder="Search by Devotee Name, ID, DOB, Mobile No."
              value={searchTerm}
              onChange={handleSearch}
              onSearch={(val) => handleSearch(val)}
            />
          </div>
        ),
      })
    );
  }, [dispatch, searchTerm]);

  useEffect(() => {
    fetchDevotees();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <FormErrorText message={error} />;
  }

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full h-full">
      {/* Filter Section */}
      <div className="mb-4">
        <AdminActionsHeader
          filter={{
            labelText: 'Filtered by',
            options: statusFilterOptions,
            value: statusFilter,
            onChange: setStatusFilter,
          }}
          action={{
            label: 'New Devotee',
            onClick: () => {
              dispatch(resetAll());
              navigate(pathname.DEVOTEE.CREATE_BY_BRANCH_FORM);
            },
          }}
        />
      </div>

      {/* Data Grid */}
      <div className="flex-1 min-h-0 w-full">
        <DataGridTable
          key="devotee-list-grid-stable"
          columns={columns}
          rows={filteredDevotees}
          height={600}
          enablePagination={true}
          pageSizeOptions={[10, 25, 50, 100]}
          props={{
            disableColumnMenu: true,
            disableColumnFilter: true,
            disableColumnSelector: true,
            disableColumnResize: true,
            columnVisibilityModel: {},
            initialState: {
              columns: {
                columnVisibilityModel: {},
              },
            },
            sx: {
              '& .MuiDataGrid-root': {
                border: '1px solid #e0e0e0',
                width: '100% !important',
              },
              '& .MuiDataGrid-columnHeaders': {
                backgroundColor: '#f8f9fa',
                borderBottom: '2px solid #e0e0e0',
              },
              '& .MuiDataGrid-cell': {
                borderRight: '1px solid #e0e0e0',
                borderBottom: '1px solid #f0f0f0',
              },
              '& .MuiDataGrid-columnHeader': {
                borderRight: '1px solid #e0e0e0',
              },
              '& .MuiDataGrid-filler': {
                display: 'none !important',
              },
              '& .MuiDataGrid-main': {
                width: '100% !important',
              },
              '& .MuiDataGrid-virtualScroller': {
                width: '100% !important',
              },
            },
          }}
        />
      </div>
    </div>
  );
};

export default DevoteeList;
