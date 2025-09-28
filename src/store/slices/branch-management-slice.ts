import { createSlice } from "@reduxjs/toolkit";

const initialState: { data: any[] } = {
    data: [
        {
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
            trust_name: "XYZ Trust",
            bank_account: 9282233223233
        },
        {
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
            trust_name: "XYZ Trust",
            bank_account: 9282233223233
        },
        {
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
            trust_name: "XYZ Trust",
            bank_account: 9282233223233
        },
    ]
}

const BranchSlice = createSlice({
    name: "branch",
    initialState: initialState,
    reducers: {
        // adding new branch
        addBranch(state, actions) {
            const newBranch  = actions.payload.data
            state.data.push(newBranch)
        },
        // updating the existing branch
        updateBranch() {
            
        },
        // intial load the branches after fetch
        initialBranchRecordLoad(state, actions) {
            let branches = actions.payload.data
            state.data = branches
        }
    }
})


export const { addBranch, updateBranch, initialBranchRecordLoad } = BranchSlice.actions
export const branchReducer = BranchSlice.reducer