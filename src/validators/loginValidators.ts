import * as Yup from 'yup';

// User Login Validation Schema
export const userLoginValidationSchema = Yup.object().shape({
  mobile: Yup.string()
    .required('Mobile number is required')
    .matches(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit mobile number')
    .test('mobile-format', 'Mobile number should be 10 digits', (value) => {
      if (!value) return false;
      const digits = value.replace(/\D/g, '');
      return digits.length === 10;
    }),
  password: Yup.string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters long'),
  remember_me: Yup.boolean(),
});

// Admin Login Validation Schema
export const adminLoginValidationSchema = Yup.object().shape({
  email: Yup.string()
    .required('Email or mobile number is required')
    .test(
      'email-or-mobile',
      'Please enter a valid email or mobile number',
      (value) => {
        if (!value) return false;

        // Check if it's an email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(value)) {
          return true;
        }

        // Check if it's a mobile number
        const mobileRegex = /^[6-9]\d{9}$/;
        const digits = value.replace(/\D/g, '');
        return mobileRegex.test(digits) && digits.length === 10;
      }
    ),
  password: Yup.string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters long'),
  remember_me: Yup.boolean(),
});
