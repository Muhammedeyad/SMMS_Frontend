import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import DataGridTable from '../../../components/data-grid/DataGridTable';
import { setHeader } from '../../../store/slices/headerSlice';
import { HiMiniFire } from 'react-icons/hi2';
import type { GridColDef } from '@mui/x-data-grid';
import AdminActionsHeader from '../../../components/header/AdminActionsHeader';
import SearchBar from '../../../components/common/search-bar/SearchBar';
import { BranchModal } from '../../../components/common/modal/BranchModal';
import { IoEyeSharp } from "react-icons/io5";
import { FaEdit } from 'react-icons/fa';
import { initialBranchRecordLoad } from '../../../store/slices/branch-management-slice';




const BranchList: React.FC = () => {
    const dispatch = useDispatch();
    const [query, setQuery] = useState('');
    const [isBranchModalOpen, setIsBranchModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState<'add' | 'edit' | 'view'>('add');
    const [filterValue, setFilterValue] = useState('all');
    const [selectedBranch, setSelectedBranch] = useState<null>();
    const branchData = useSelector((state)=> state.branch) // branch data come from redux 

    useEffect(() => {
        dispatch(
            setHeader({
                icon: <HiMiniFire className="text-2xl rounded-full" />,
                title: 'Branch Management',
                description: 'Manage your Branch Information',
                additionalContent: (
                    <div className="w-full max-w-xs">
                        <SearchBar
                            placeholder="Search by Branch Name,ID"
                            value={query}
                            onChange={setQuery}
                            onSearch={(val) => setQuery(val)}
                        />
                    </div>
                ),
            })
        );
    }, [dispatch]);



    const columns: GridColDef[] = [
        { field: 'branch_id', headerName: 'Branch ID', width: 150 },
        { field: 'branch_name', headerName: 'Name', width: 150 },
        { field: 'branch_email', headerName: 'Email ID', width: 200 },
        { field: 'branch_pin', headerName: 'PIN Code', width: 150 },
        { field: 'branch_manager', headerName: 'Manager', width: 150 },
        { field: 'branch_manager_mobile_no1', headerName: 'Mobile No.', width: 150 },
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
            field: 'actions', headerName: 'Actions', width: 250,
            renderCell: (params) => (
                <>
                    <button
                        type="button"
                        className="p-1.5 rounded hover:bg-gray-100 text-orange-600 cursor-pointer"
                        onClick={() => {
                            setModalMode('view');
                            setIsBranchModalOpen(true);
                            setSelectedBranch(params.row)
                        }}
                        aria-label="Edit user"
                    >
                        <IoEyeSharp size={18} />
                    </button>
                    <button
                        type="button"
                        className="p-1.5 rounded hover:bg-gray-100 text-orange-600 cursor-pointer"
                        onClick={() => {
                            setModalMode('edit');
                            setIsBranchModalOpen(true);
                            setSelectedBranch(params.row)
                        }}
                        aria-label="Edit user"
                    >
                        <FaEdit size={18} />
                    </button>
                </>
            ),
        },
    ];
    const rows = [
        {
            id: 1,
            branch_id: 1,
            branch_name: "Chennai",
            branch_type: "Camp",
            ho: "Yes",
            branch_city: "Guindi",
            branch_address_line: 922928,
            branch_pin: 29292,
            branch_manager: "Murali",
            branch_email: "murali@swaas.net",
            branch_manager_mobile_no1: 9487013133,
            branch_manager_mobile_no2: 9387012366,
            trust: "Trust 1",
            bank_account: "Branch 1",
            status: "Active"
        },
        {
            id: 2,
            branch_id: 2,
            branch_name: "Chennai",
            branch_type: "Camp",
            ho: "Yes",
            branch_city: "Guindi",
            branch_address_line: 922928,
            branch_pin: 29292,
            branch_manager: "Murali",
            branch_email: "murali@swaas.net",
            branch_manager_mobile_no1: 9487013133,
            branch_manager_mobile_no2: 9387012366,
            trust: "Trust 3",
            bank_account: "Branch 1",
            status: "Active"
        },
        {
            id: 3,
            branch_id: 3,
            branch_name: "Chennai",
            branch_type: "Camp",
            ho: "Yes",
            branch_city: "Guindi",
            branch_address_line: 922928,
            branch_pin: 29292,
            branch_manager: "Murali",
            branch_email: "murali@swaas.net",
            branch_manager_mobile_no1: 9487013133,
            branch_manager_mobile_no2: 9387012366,
            trust: "Trust 1",
            bank_account: "Branch 1",
            status: "inactive"
        },
    ];

    // fetched branches will be stored initil;y
    useEffect(() => {
        dispatch(initialBranchRecordLoad({ data: rows }))
    }, [])

    // Filter rows based on selected filter value
    const filteredRows = rows.filter((row) => {
        const statusMatch =
            filterValue === 'all' ||
            row.status.toLowerCase() === filterValue.toLowerCase();
        
        return statusMatch;
    });

    //   handle branch data submission either add or update
    const handleBranchSubmit = (branchData) => {
        if (modalMode === 'add') {
            console.log('Adding new branch:', branchData);
        } else {
            console.log('Updating branch:', branchData);
        }
    }
    return (
        <div className="min-w-0">
            <hr className="border-gray-300 mb-6" />
            <AdminActionsHeader
                filter={{
                    labelText: 'Filter',
                    onChange: (value) => {
                        setFilterValue(value);
                    },
                    value: filterValue,
                    options: [
                        { label: 'All', value: 'all' },
                        { label: 'Active', value: 'active' },
                        { label: 'Inactive', value: 'inactive' },
                    ],

                    className: 'text-white px-4',
                }}

                action={{
                    label: 'New Branch',
                    onClick: () => {
                        setModalMode('add');
                        setSelectedBranch(null);
                        setIsBranchModalOpen(true);
                    },
                    className: 'bg-orange-600 text-white px-4',
                }}
            />

            <div className="mt-4 md:mt-6 h-[500px]">
                <DataGridTable
                    columns={columns}
                    enablePagination={false}
                    rows={filteredRows}
                    checkboxSelection={true}
                    rowCount={filteredRows.length}

                />
            </div>
            <BranchModal
                isOpen={isBranchModalOpen}
                onClose={() => setIsBranchModalOpen(false)}
                onSubmit={handleBranchSubmit}
                mode={modalMode}
                branchData={selectedBranch}
            />
        </div>
    )
}


export default BranchList