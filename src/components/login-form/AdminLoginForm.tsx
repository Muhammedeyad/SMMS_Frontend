'use client';
import React from 'react';
import { Formik, Form } from 'formik';
import TextInput from '../common/text-input/TextInput';
import PasswordInput from '../common/text-input/PasswordInput';
import Checkbox from '../common/selectable-input/RememberMeCheckbox';
import Button from '../common/button/Button';
import { adminLoginValidationSchema } from '../../validators/loginValidators';
import type {
  AdminLoginFormValues,
  AdminLoginFormProps,
} from '../../types/login.types';
import { LoadingSpinner } from '../common/loaders';
import FormErrorText from '../common/form/FormErrorText';

const AdminLoginForm: React.FC<AdminLoginFormProps> = ({
  onSubmit,
  loading = false,
  errorMessage = '',
}) => {
  const initialValues: AdminLoginFormValues = {
    email: '',
    password: '',
    remember_me: false,
  };

  const handleSubmit = async (values: AdminLoginFormValues) => {
    onSubmit(values);
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={adminLoginValidationSchema}
      onSubmit={handleSubmit}
    >
      {({ values, errors, touched, setFieldValue, handleChange }) => (
        <Form className="w-full p-2 sm:p-2.5 md:p-4">
          <div className="w-full">
            <TextInput
              id="email"
              name="email"
              label="Email / Mobile Number"
              placeholder="Enter email or mobile number"
              value={values.email}
              onChange={handleChange}
              error={touched.email && errors.email ? errors.email : null}
              required
            />
          </div>

          <div className="mt-2 sm:mt-2.5 md:mt-3 w-full">
            <PasswordInput
              id="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              label="Password"
              placeholder="Enter Password"
              error={
                touched.password && errors.password ? errors.password : null
              }
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-2.5 md:gap-3 py-1.5 sm:py-2 md:py-2.5 mt-2 sm:mt-2.5 md:mt-3 w-full">
            <div className="flex gap-2.5 items-center text-slate-600">
              <Checkbox
                label="Remember me"
                checked={values.remember_me}
                onChange={(checked) => setFieldValue('remember_me', checked)}
                size="sm"
              />
            </div>
            <button
              type="button"
              className="text-xs underline cursor-pointer text-stone-950 hover:text-orange-600 transition-colors text-left sm:text-right"
            >
              Change Password?
            </button>
          </div>

          <div className="mt-3 sm:mt-4 md:mt-6 w-full">
            <Button
              type="submit"
              disabled={loading}
              className="flex gap-2 justify-center items-center px-3 sm:px-3 md:px-4 py-2 sm:py-2 md:py-2.5 w-full bg-orange-600 rounded-xl min-h-[40px] sm:min-h-[44px] md:min-h-[50px] text-sm sm:text-base md:text-lg font-medium text-white hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <LoadingSpinner /> : 'Log in'}
            </Button>
          </div>
          {errorMessage && (
            <div className="mt-3 sm:mt-4 md:mt-6 w-full">
              <FormErrorText message={errorMessage} />
            </div>
          )}
        </Form>
      )}
    </Formik>
  );
};

export default AdminLoginForm;
