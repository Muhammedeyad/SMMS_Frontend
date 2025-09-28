// Centralized options for selects and radios

import type { CityOptionTYpe, FilterOption, OptionBase } from '../types/common.types';

export const genderOptions = [
  { label: 'Male', value: 'Male' },
  { label: 'Female', value: 'Female' },
  { label: 'Other', value: 'Other' },
];

export const stateOptions = [
  { label: 'California', value: 'california' },
  { label: 'New York', value: 'new-york' },
  { label: 'Texas', value: 'texas' },
];

export const devoteeCategoryOptions = [
  { label: 'VIP', value: 'vip' },
  { label: 'Influencer', value: 'influencer' },
  { label: 'Govt', value: 'govt' },
  { label: 'Private', value: 'private' },
  { label: 'Potential', value: 'potential' },
];

export const devoteeTypeOptions = [
  { label: 'Devotee', value: 'devotee' },
  { label: 'Volunteer', value: 'volunteer' },
  { label: 'Active Volunteer', value: 'active_volunteer' },
];

export const statusOptions = [
  { label: 'Active', value: 1 },
  { label: 'InActive', value: 0 },
];

export const yesNoOptions = [
  { label: 'Yes', value: 1 },
  { label: 'No', value: 0 },
];

export const VOLUNTEER_TYPE = [
  {
    label: 'Physical',
    value: 'Physical',
  },
  {
    label: 'Material',
    value: 'Material',
  },
];

export const occupationOptions = [
  { label: 'Software Engineer', value: 'software-engineer' },
  { label: 'Doctor', value: 'doctor' },
  { label: 'Teacher', value: 'teacher' },
  { label: 'Business Owner', value: 'business-owner' },
  { label: 'Other', value: 'other' },
];
export const maritalStatusOptions = [
  { label: 'Single', value: 'S' },
  { label: 'Married', value: 'M' },
  { label: 'Widow', value: 'W' },
];

export const kuladeivamStatusOptions = [
  { label: 'Known', value: 1 },
  { label: 'Unknown', value: 0 },
];

export const branchOptions = [
  { label: 'Branch 1', value: 'branch-1' },
  { label: 'Branch 2', value: 'branch-2' },
  { label: 'Branch 3', value: 'branch-3' },
];

export const userRoleOptions = [
  { label: 'Admin', value: 'admin' },
  { label: 'Branch Manager', value: 'branch_manager' },
  { label: 'Staff', value: 'staff' },
  { label: 'User', value: 'user' },
];

// Login flow specific branches
export const loginBranchOptions = [
  { label: 'Chennai Branch', value: 'chennai' },
  { label: 'Mumbai Branch', value: 'mumbai' },
  { label: 'Delhi Branch', value: 'delhi' },
  { label: 'Bangalore Branch', value: 'bangalore' },
];

// Filter options for status
export const statusFilterOptions: FilterOption[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Inactive', value: 'inactive' },
];

export const poojaChannelOptions: OptionBase[] = [
  { label: 'Application', value: 'Application' },
  { label: 'Online', value: 'Online' },
];



export const branchCityOptions: CityOptionTYpe[] =[ 
  {label: "Branch City 1", value: "Mambalam"},
  {label: "Branch City 2", value: "Guindi"},
  {label: "Branch City 3", value: "Tambaram"}
]

export const trustOptions: CityOptionTYpe[] =[ 
  {label: "Branch Trust 1", value: "Trust 1"},
  {label: "Branch Trust 2", value: "Trust 2"},
  {label: "Branch Trust 3", value: "Trust 3"}
]
export const branchAccountOptions: CityOptionTYpe[] =[ 
  {label: "Branch Account 1", value: "Branch 1"},
  {label: "Branch Account 2", value: "Branch 2"},
  {label: "Branch Account 3", value: "Branch 3"}
]