import React from 'react'
import Modal from './Modal'
import Button from '../button/Button';
import DataGridTable from '../../data-grid/DataGridTable';
import { DisplayKeyValue } from '../key-value-display/DisplayKeyValue';

export const BranchViewModal: React.FC = ({
    isOpen,
    handleClose,
    mode,
    selectedBranch
}) => {


    const displaykeyvalue = [
        { key: "branch_id", label: "Branch ID" },
        { key: "branch_manager", label: "Branch Manager" },
        { key: "branch_name", label: "Branch Name" },
        { key: "branch_email", label: "Branch Manager Email ID" },
        { key: "branch_type", label: "Branch Type" },
        { key: "branch_manager_mobile_no1", label: "Branch Manager Mobile No. 01" },
        { key: "branch_manager_mobile_no2", label: "Branch Manager Mobile No. 02" },
        { key: "branch_city", label: "Branch City" },
        { key: "trust", label: "Trust" },
        { key: "branch_address_line", label: "Branch Address" },
        { key: "status", label: "Status" },
        { key: "branch_pin", label: "Pin Code" },
    ]
    const rows = [
        { id: 1, account_id: 1, account_name: "Petro Tech", status: "Active" },
        { id: 2, account_id: 2, account_name: "Balanchandra", status: "Active" },
    ]
    const columns = [
        { field: 'account_id', headerName: 'Account ID', width: 250 },
        { field: 'account_name', headerName: 'Account Name', width: 325 },
        { field: 'status', headerName: 'Status', width: 325 },
    ]
    const footer = (
        <div className="flex gap-3 justify-end">
            <Button variant="primary" onClick={handleClose} className="w-24 ">
                Cancel
            </Button>
        </div>
    );


    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            title={mode == 'view' ? "View Branch Details" : ""}
            description={mode == 'edit' ? "Editing the Branch Details" : "Fill in the details to add a new branch"}
            footer={footer}
            size="xl"
        >
            <div className='grid md:grid-cols-2 gap-6 mb-10 mt-3'>

                {
                    selectedBranch && displaykeyvalue.map((item, idx) => (
                        
                        <DisplayKeyValue
                            key={idx}
                            label={item.label}
                            required={true}
                            error={undefined}
                            id={1}
                            value={selectedBranch[item.key]}
                        />
                    ))

                }
                <DisplayKeyValue
                    label={'Branch ID'}
                    required={true}
                    error={undefined}
                    id={1}
                    value={'1'}
                />

            </div>
            <DataGridTable
                columns={columns}
                enablePagination={false}
                rows={rows}
                checkboxSelection={true}
                rowCount={rows?.length}
            />
        </Modal>
    )
}
