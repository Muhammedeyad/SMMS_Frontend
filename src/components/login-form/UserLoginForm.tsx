'use client';
import React from 'react';
import { Formik, Form } from 'formik';
import MobileNumberInput from '../common/text-input/MobileNumberInput';
import Checkbox from '../common/selectable-input/RememberMeCheckbox';
import Button from '../common/button/Button';
import { userLoginValidationSchema } from '../../validators/loginValidators';
import type {
  UserLoginFormValues,
  UserLoginFormProps,
} from '../../types/login.types';
import PasswordInput from '../common/text-input/PasswordInput';
import FormErrorText from '../common/form/FormErrorText';
import { LoadingSpinner } from '../common/loaders';
import { Link } from 'react-router-dom';
import { pathname } from '../../constants/common-constants';

const UserLoginForm: React.FC<UserLoginFormProps> = ({
  onSubmit,
  loading,
  errorMessage,
}) => {
  const initialValues: UserLoginFormValues = {
    mobile: '',
    password: '',
    remember_me: false,
  };

  const handleSubmit = async (values: UserLoginFormValues) => {
    onSubmit(values);
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={userLoginValidationSchema}
      onSubmit={handleSubmit}
    >
      {({ values, errors, touched, setFieldValue, handleChange }) => (
        <Form className="w-full p-2 sm:p-2.5 md:p-4">
          <div className="w-full">
            <MobileNumberInput
              id="mobile"
              name="mobile"
              label="Mobile Number"
              placeholder="Enter the Mobile Number"
              value={values.mobile}
              onChange={handleChange}
              error={touched.mobile && errors.mobile ? errors.mobile : null}
              required
            />
          </div>

          <div className="mt-2 sm:mt-2.5 md:mt-3 w-full">
            <PasswordInput
              id="password"
              name="password"
              label="Password"
              placeholder="Enter Password"
              value={values.password}
              onChange={handleChange}
              error={
                touched.password && errors.password ? errors.password : null
              }
              required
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
            <span className="text-xs cursor-pointer text-orange-550 underline">
              <Link to={pathname.DEVOTEE.REGISTER}>
                Not a Devotee? Register
              </Link>
            </span>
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

export default UserLoginForm;
