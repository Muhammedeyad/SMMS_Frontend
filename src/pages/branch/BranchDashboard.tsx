import React from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setHeader } from '../../store/slices/headerSlice';
import { HiMiniUserGroup } from 'react-icons/hi2';
import { loginBranchOptions } from '../../constants/options';

const BranchDashboard: React.FC = () => {
  const { branchId } = useParams<{ branchId: string }>();
  const dispatch = useDispatch();

  const branchInfo = loginBranchOptions.find(
    (branch: { label: string; value: string }) => branch.value === branchId
  );

  React.useEffect(() => {
    dispatch(
      setHeader({
        title: `${branchInfo?.label || 'Branch'} Dashboard`,
        icon: <HiMiniUserGroup className="text-2xl rounded-full" />,
        description: `Welcome to ${branchInfo?.label || 'Branch'} management dashboard`,
      })
    );
  }, [dispatch, branchInfo]);

  return (
    <div className="min-w-0">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          {branchInfo?.label || 'Branch'} Dashboard
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <h3 className="text-lg font-medium text-orange-900 mb-2">
              Branch Operations
            </h3>
            <p className="text-orange-700 text-sm">
              Manage daily branch operations, staff, and activities.
            </p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="text-lg font-medium text-blue-900 mb-2">
              Devotee Management
            </h3>
            <p className="text-blue-700 text-sm">
              Handle devotee registrations and branch-specific services.
            </p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="text-lg font-medium text-green-900 mb-2">
              Reports & Analytics
            </h3>
            <p className="text-green-700 text-sm">
              View branch performance metrics and generate reports.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Quick Actions
          </h3>
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
              View Devotees
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Manage Staff
            </button>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              Generate Report
            </button>
            <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
              Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BranchDashboard;
