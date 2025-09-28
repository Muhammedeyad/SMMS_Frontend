export type OptionBase<TValue = string | number> = {
  label: string;
  value: TValue;
} & Record<string, unknown>;



export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface UserFormData {
  username: string;
  branchName: string;
  branchId: string;
  userRole: string;
  status: string;
}

export interface AddUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (userData: UserFormData) => void;
}

export interface EditUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (userData: UserFormData & { id: number }) => void;
  userData: (UserFormData & { id: number }) | null;
}

export interface UserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (userData: UserFormData & { id?: number }) => void;
  userData?: (UserFormData & { id: number }) | null;
  mode: 'add' | 'edit';
}

export type FilterOption = { label: string; value: string };

export type FilterDropdownProps = {
  labelText?: string;
  options: FilterOption[];
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
};

export type ActionButtonProps = {
  label?: string;
  onClick?: () => void;
  className?: string;
};

export type AdminActionsHeaderProps = {
  className?: string;
  filter?: FilterDropdownProps | false;
  action?: ActionButtonProps | false;
};

export type ModalProps = {
  /**
   *  Indicates whether the modal is open.
   */
  isOpen: boolean;
  /**
   *  Indicates the callback function when the modal is closed.
   */
  onClose: () => void;
  /**
   *  Indicates the title of the modal.
   */
  title?: string;
  /**
   *  Indicates the description to be displayed in the modal (below the title).
   */
  description?: string;
  /**
   *  Indicates the children/child components of the modal.
   */
  children?: React.ReactNode;
  /**
   *  Indicates the footer of the modal.
   */
  footer?: React.ReactNode;
  /**
   *  Indicates whether the close button should be shown.
   */
  showCloseButton?: boolean;
  /**
   *  Indicates whether the modal should be closed when the backdrop is clicked.
   */
  closeOnBackdrop?: boolean;
  /**
   *  Indicates whether the modal should be closed when the escape key is pressed.
   */
  closeOnEsc?: boolean;
  /**
   *  Indicates the size of the modal.
   *  Default is 'lg'.
   *  Available sizes are 'sm', 'md', 'lg', 'xl', 'full'.
   */
  size?: ModalSize;
  /**
   *  Indicates the class name to be applied to the modal.
   */
  className?: string;
  /**
   *  Indicates the class name to be applied to the content of the modal.
   */
  contentClassName?: string;
};

export interface RoleSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCancel: () => void;
  onSelectRole: (role: OptionBase) => void;
  availableRoles: OptionBase[];
}

export interface BranchSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCancel: () => void;
  onSelectBranch: (branch: OptionBase) => void;
  availableBranches: OptionBase[];
}

export interface SnackBarProps {
  open: boolean;
  onClose: () => void;
}


export interface CityOptionTYpe {
  label: string,
  value: string | number
}