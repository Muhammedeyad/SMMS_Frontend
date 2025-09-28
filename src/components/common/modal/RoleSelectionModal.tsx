import React, { useState } from 'react';
import Modal from './Modal';
import Button from '../button/Button';
import DropdownField from '../dropdown/Dropdown';
import type { RoleSelectionModalProps } from '../../../types/common.types';
import type { OptionBase } from '../../../types/common.types';

const RoleSelectionModal: React.FC<RoleSelectionModalProps> = ({
  isOpen,
  onClose,
  onCancel,
  onSelectRole,
  availableRoles,
}) => {
  const [selectedRole, setSelectedRole] = useState<OptionBase | null>(null);

  const handleContinue = () => {
    if (selectedRole) {
      onSelectRole(selectedRole);
      onClose();
    }
  };

  const handleClose = () => {
    onClose();
  };

  const handleCancel = () => {
    setSelectedRole(null);
    onCancel();
  };

  const footer = (
    <div className="flex gap-3 justify-end">
      <Button variant="secondary" onClick={handleCancel} className="w-24">
        Cancel
      </Button>
      <Button
        variant="primary"
        onClick={handleContinue}
        className="w-24"
        disabled={!selectedRole}
      >
        Continue
      </Button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Select Your Role"
      description="You have multiple roles. Please select which role you want to use for this session."
      footer={footer}
      size="lg"
    >
      <div className="w-full">
        <DropdownField
          label="Select Role"
          placeholder="Choose your role"
          options={availableRoles}
          value={selectedRole}
          onChange={(option) => setSelectedRole(option)}
          required
        />
      </div>
    </Modal>
  );
};

export default RoleSelectionModal;
