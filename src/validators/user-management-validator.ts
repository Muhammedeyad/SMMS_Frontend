import * as Yup from 'yup';

// Add User Validation Schema
export const addUserValidationSchema = Yup.object().shape({
  username: Yup.string()
    .required('Username is required')
    .min(3, 'Username must be at least 3 characters long')
    .max(50, 'Username must be less than 50 characters')
    .matches(
      /^[a-zA-Z0-9_]+$/,
      'Username can only contain letters, numbers, and underscores'
    ),

  branchName: Yup.string()
    .required('Branch name is required')
    .min(2, 'Branch name must be at least 2 characters long')
    .max(100, 'Branch name must be less than 100 characters'),

  branchId: Yup.string()
    .required('Branch ID is required')
    .test('is-number', 'Branch ID must be a number', (value) => {
      if (!value) return false;
      return !isNaN(Number(value));
    })
    .test('positive-number', 'Branch ID must be a positive number', (value) => {
      if (!value) return false;
      const num = Number(value);
      return num > 0;
    }),

  userRole: Yup.string()
    .required('User role is required')
    .oneOf(
      ['admin', 'branch_manager', 'staff', 'user'],
      'Please select a valid user role'
    ),

  status: Yup.string()
    .required('Status is required')
    .oneOf(['active', 'inactive'], 'Please select a valid status'),
});

// Edit User Validation Schema (can be extended later)
export const editUserValidationSchema = Yup.object().shape({
  username: Yup.string()
    .min(3, 'Username must be at least 3 characters long')
    .max(50, 'Username must be less than 50 characters')
    .matches(
      /^[a-zA-Z0-9_]+$/,
      'Username can only contain letters, numbers, and underscores'
    ),

  branchName: Yup.string()
    .min(2, 'Branch name must be at least 2 characters long')
    .max(100, 'Branch name must be less than 100 characters'),

  branchId: Yup.string()
    .test('is-number', 'Branch ID must be a number', (value) => {
      if (!value) return true; // Allow empty for edit
      return !isNaN(Number(value));
    })
    .test('positive-number', 'Branch ID must be a positive number', (value) => {
      if (!value) return true; // Allow empty for edit
      const num = Number(value);
      return num > 0;
    }),

  userRole: Yup.string().oneOf(
    ['admin', 'branch_manager', 'staff', 'user'],
    'Please select a valid user role'
  ),

  status: Yup.string().oneOf(
    ['active', 'inactive'],
    'Please select a valid status'
  ),
});
