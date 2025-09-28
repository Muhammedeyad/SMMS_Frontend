import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import TextInput from '../text-input/TextInput';
import DropdownField from '../dropdown/Dropdown';
import Button from '../button/Button';
import {
  addUserValidationSchema,
  editUserValidationSchema,
} from '../../../validators/user-management-validator';
import type {
  OptionBase,
  UserFormData,
  UserModalProps,
} from '../../../types/common.types';
import {
  branchOptions,
  userRoleOptions,
  statusOptions,
} from '../../../constants/options';




const UserModal: React.FC<UserModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  userData = null,
  mode,
}) => {
  const [formData, setFormData] = useState<UserFormData>({
    username: '',
    branchName: '',
    branchId: '',
    userRole: '',
    status: '',
  });

  const [errors, setErrors] = useState<Partial<UserFormData>>({});

  useEffect(() => {
    if (mode === 'edit' && userData) {
      setFormData({
        username: userData.username || '',
        branchName: userData.branchName || '',
        branchId: userData.branchId || '',
        userRole: userData.userRole || '',
        status: userData.status || '',
      });
    } else if (mode === 'add') {
      setFormData({
        username: '',
        branchName: '',
        branchId: '',
        userRole: '',
        status: '',
      });
    }
    setErrors({});
  }, [userData, mode]);

  const handleInputChange =
    (field: keyof UserFormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));
      // Clear error when user starts typing
      if (errors[field]) {
        setErrors((prev: Partial<UserFormData>) => ({
          ...prev,
          [field]: undefined,
        }));
      }
    };

  const handleDropdownChange =
    (field: keyof UserFormData) => (option: OptionBase | null) => {
      setFormData((prev) => ({
        ...prev,
        [field]: option?.value || '',
      }));

      if (errors[field]) {
        setErrors((prev: Partial<UserFormData>) => ({
          ...prev,
          [field]: undefined,
        }));
      }
    };

  const validateForm = async (): Promise<boolean> => {
    try {
      const schema =
        mode === 'add' ? addUserValidationSchema : editUserValidationSchema;
      await schema.validate(formData, { abortEarly: false });
      setErrors({});
      return true;
    } catch (error: unknown) {
      const newErrors: Partial<UserFormData> = {};
      if (error && typeof error === 'object' && 'inner' in error) {
        const yupError = error as {
          inner: Array<{ path?: string; message: string }>;
        };
        yupError.inner.forEach((err) => {
          if (err.path) {
            newErrors[err.path as keyof UserFormData] = err.message;
          }
        });
      }
      setErrors(newErrors);
      return false;
    }
  };

  const handleSubmit = async () => {
    const isValid = await validateForm();
    if (isValid) {
      const submitData =
        mode === 'edit' && userData
          ? { ...formData, id: userData.id }
          : formData;
      onSubmit(submitData);
      handleClose();
    }
  };

  const handleClose = () => {
    setFormData({
      username: '',
      branchName: '',
      branchId: '',
      userRole: '',
      status: '',
    });
    setErrors({});
    onClose();
  };

  const isEditMode = mode === 'edit';
  const modalTitle = isEditMode ? 'Edit User' : 'Add New User';
  const modalDescription = isEditMode
    ? 'Editing the User'
    : 'Fill in the details to add user';
  const buttonText = isEditMode ? 'Update' : 'Add';

  const footer = (
    <div className="flex gap-3 justify-end">
      <Button variant="secondary" onClick={handleClose} className="w-24">
        Cancel
      </Button>
      <Button variant="primary" onClick={handleSubmit} className="w-24">
        {buttonText}
      </Button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={modalTitle}
      description={modalDescription}
      footer={footer}
      size="xl"
    >
      <div className="grid grid-cols-2 gap-4 w-full">
        <TextInput
          label="User Name"
          placeholder="Enter username"
          value={formData.username}
          onChange={handleInputChange('username')}
          required
          error={errors.username}
        />

        <DropdownField
          label="Branch Name"
          placeholder="Select branch name"
          value={
            branchOptions.find(
              (option: OptionBase) => option.value === formData.branchName
            ) || null
          }
          options={branchOptions}
          onChange={handleDropdownChange('branchName')}
          required
          error={errors.branchName}
        />

        <TextInput
          label="Branch ID"
          placeholder="Enter branch ID"
          type="number"
          value={formData.branchId}
          onChange={handleInputChange('branchId')}
          required
          error={errors.branchId}
        />

        <DropdownField
          label="User Role"
          placeholder="Select user role"
          options={userRoleOptions}
          value={
            userRoleOptions.find(
              (option) => option.value === formData.userRole
            ) || null
          }
          onChange={handleDropdownChange('userRole')}
          required
          error={errors.userRole}
        />

        <DropdownField
          label="Status"
          placeholder="Select status"
          options={statusOptions}
          value={
            statusOptions.find(
              (option) => String(option.value) === formData.status
            ) || null
          }
          onChange={handleDropdownChange('status')}
          required
          error={errors.status}
        />
      </div>
    </Modal>
  );
};

export default UserModal;
