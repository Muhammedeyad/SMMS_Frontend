import React, { useState } from 'react';
import Modal from './Modal';
import Button from '../button/Button';
import DropdownField from '../dropdown/Dropdown';
import type { BranchSelectionModalProps } from '../../../types/common.types';
import type { OptionBase } from '../../../types/common.types';

const BranchSelectionModal: React.FC<BranchSelectionModalProps> = ({
  isOpen,
  onCancel,
  onSelectBranch,
  availableBranches,
}) => {
  const [selectedBranch, setSelectedBranch] = useState<OptionBase | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const getModalHeight = () => {
    const baseHeight = 100;
    const dropdownHeight = isDropdownOpen ? 320 : 0;
    return Math.min(baseHeight + dropdownHeight, window.innerHeight * 0.8);
  };

  const handleContinue = () => {
    if (selectedBranch) {
      onSelectBranch(selectedBranch);
    }
  };

  const handleCancel = () => {
    setSelectedBranch(null);
    setIsDropdownOpen(false);
    onCancel();
  };

  const handleDropdownMenuOpen = () => {
    setIsDropdownOpen(true);
  };

  const handleDropdownMenuClose = () => {
    setIsDropdownOpen(false);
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
        disabled={!selectedBranch}
      >
        Continue
      </Button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleCancel}
      title="Logged in as Branch User!"
      description="You have Multiple Branches Mapped, Select your Branch to Continue"
      footer={footer}
      size="lg"
      contentClassName="overflow-visible"
      className="overflow-visible"
      closeOnBackdrop={false}
    >
      <div
        className="w-full transition-all duration-300 ease-in-out"
        style={{ minHeight: `${getModalHeight()}px` }}
      >
        <DropdownField
          label="Your Branch"
          placeholder="Select/Search Your Branch Name"
          options={availableBranches}
          value={selectedBranch}
          onChange={(option) => setSelectedBranch(option)}
          onMenuOpen={handleDropdownMenuOpen}
          onMenuClose={handleDropdownMenuClose}
          required
          className="relative z-50"
        />
      </div>
    </Modal>
  );
};

export default BranchSelectionModal;
