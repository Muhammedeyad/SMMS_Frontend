import React, { useEffect, useState } from 'react';
import AdminLoginForm from '../../components/login-form/AdminLoginForm';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { authenticate, setTokenData } from './authenticate';
import BranchSelectionModal from '../../components/common/modal/BranchSelectionModal';
import RoleSelectionModal from '../../components/common/modal/RoleSelectionModal';
import type {
  AdminLoginFormValues,
  AdminLoginRequestBody,
} from '../../types/login.types';
import { apiHandler } from '../../utils/api-handler';
import {
  adminLogin,
  getBranchesByUser,
  getUserRoles,
} from '../../services/auth-services';
import type { RootState } from '../../store/store';
import type { OptionBase } from '../../types/common.types';
import { resetUser, setPartialUserData } from '../../store/slices/userSlice';

const AdminLogin: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [showRoleModal, setShowRoleModal] = useState<boolean>(false);
  const [showBranchModal, setShowBranchModal] = useState<boolean>(false);
  const [selectedRole, setSelectedRole] = useState<OptionBase | null>(null);
  const [availableRoles, setAvailableRoles] = useState<OptionBase[]>([]);
  const [availableBranches, setAvailableBranches] = useState<OptionBase[]>([]);

  const { user_id } = useSelector((state: RootState) => state.user.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAdminLogin = async (value: AdminLoginFormValues) => {
    const reqBody: AdminLoginRequestBody = {
      username: value.email,
      password: value.password,
    };
    const response = await apiHandler(() => adminLogin(reqBody), {
      onLoadingChange: setLoading,
      onError: (message) => {
        setErrorMessage(message);
      },
    });
    setTokenData(response, dispatch, setErrorMessage);
  };

  const handleClose = () => {
    setShowRoleModal(false);
    setShowBranchModal(false);
  };

  const handleCancel = () => {
    handleClose();
    setSelectedRole(null);
    setAvailableRoles([]);
    setAvailableBranches([]);
    setErrorMessage('');
    dispatch(resetUser());
  };

  const handleRoleSelect = async (selectedRole: OptionBase) => {
    setSelectedRole({ ...selectedRole });
    setShowRoleModal(false);
  };

  const handleAuthenticate = async (
    selectedBranch: OptionBase | null = null
  ) => {
    if (selectedBranch) {
      dispatch(setPartialUserData({ branch_id: Number(selectedBranch.value) }));
    }
    await authenticate(
      Number(selectedRole?.value),
      dispatch,
      setLoading,
      setErrorMessage,
      navigate
    );
  };

  useEffect(() => {
    const fetchBranchData = async () => {
      if (!user_id) {
        return;
      }
      const branchData = await apiHandler(() => getBranchesByUser(user_id));
      if (branchData?.length === 0) {
        handleAuthenticate();
        return;
      }
      if (branchData.length <= 1) {
        handleAuthenticate({
          label: branchData[0].name,
          value: branchData[0].id,
        });
        return;
      }
      setAvailableBranches(
        branchData.map((branch) => ({
          label: branch.name,
          value: branch.id,
        }))
      );
      setShowBranchModal(true);
    };
    fetchBranchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedRole]);

  useEffect(() => {
    const fetchRolesData = async () => {
      if (!user_id) {
        return;
      }
      const roleData = await apiHandler(() => getUserRoles(user_id), {
        onLoadingChange: setLoading,
        onError: (message) => {
          setErrorMessage(message);
        },
      });

      if (roleData.roles.length === 1) {
        setSelectedRole({
          label: roleData.roles[0].role_name,
          value: roleData.roles[0].id,
        });
        return;
      }

      setAvailableRoles(
        roleData.roles.map((role) => ({
          label: role.role_name,
          value: role.id,
        }))
      );
      setShowRoleModal(true);
    };
    fetchRolesData();
  }, [user_id]);

  return (
    <div className="w-full max-w-full">
      <AdminLoginForm
        onSubmit={handleAdminLogin}
        loading={loading}
        errorMessage={errorMessage}
      />

      {/* Role Selection Modal */}
      <RoleSelectionModal
        isOpen={showRoleModal}
        onClose={handleClose}
        onCancel={handleCancel}
        onSelectRole={handleRoleSelect}
        availableRoles={availableRoles}
      />

      {/* Branch Selection Modal */}
      <BranchSelectionModal
        isOpen={showBranchModal}
        onClose={handleCancel}
        onCancel={handleCancel}
        onSelectBranch={handleAuthenticate}
        availableBranches={availableBranches}
      />
    </div>
  );
};

export default AdminLogin;
