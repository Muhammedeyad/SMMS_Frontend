import React, { useEffect, useState } from 'react'
import Modal from './Modal'
import Button from '../button/Button'
import TextInput from '../text-input/TextInput';
import DropdownField from '../dropdown/Dropdown';
import { branchAccountOptions, branchCityOptions, trustOptions } from '../../../constants/options';
import RadioButton from '../selectable-input/RadioButton';
import TextAreaInput from '../text-input/TextareaInput';
import { BranchViewModal } from './BranchViewModal';

export const BranchModal: React.FC<{ isOpen: boolean, onClose: () => void, onSubmit: (branchData: any) => void, branchData?: null | any, mode: string }> = ({
    isOpen,
    onClose,
    onSubmit,
    branchData = null,
    mode,
}) => {
    
    // view modal shows when admin click view btn
    if (mode == 'view') {
        return (
            <BranchViewModal
                isOpen={isOpen}
                handleClose={onClose}
                mode={mode}
                selectedBranch={branchData}
            />
        )
    }
    const [formData, setFormData] = useState<any>({
        branchname: "",
        branch_type: "",
        ho: "",
        branch_city: "",
        branch_address_line: "",
        branch_pin_zip_code: "",
        branch_manager: "",
        branch_manager_email_id: "",
        branch_manager_mobile_no_1: "",
        branch_manager_mobile_no_2: "",
        trust: "",
        bank_account: ""
    });
    // branch model handle submission for both add and update 
    const handleSubmit = () => {
        onSubmit(formData)
        onClose()
    }



    useEffect(() => {
        if (mode === 'edit' && branchData) {

            setFormData({
                branchname: branchData.branch_name || '',
                branch_type: branchData.branch_type || '',
                ho: branchData.ho || '',
                branch_city: branchData.branch_city || '',
                branch_address_line: branchData.branch_address_line || '',
                branch_pin_zip_code: branchData.branch_pin || '',
                branch_manager: branchData.branch_manager || '',
                branch_manager_email_id: branchData.branch_email || '',
                branch_manager_mobile_no_1: branchData.branch_manager_mobile_no1 || '',
                branch_manager_mobile_no_2: branchData.branch_manager_mobile_no2 || '',
                trust: branchData.trust || '',
                bank_account: branchData?.bank_account || '',
            });
        } else if (mode === 'add') {
            setFormData({
                branchname: '',
                branch_type: '',
                ho: '',
                branch_city: '',
                branch_address_line: '',
                branch_pin_zip_code: '',
                branch_manager: '',
                branch_manager_email_id: '',
                branch_manager_mobile_no_1: '',
                trust: '',
                bank_account: '',
            });
        }
        setErrors({});
    }, [branchData, mode]);


    const [errors, setErrors] = useState<string>()
    const handleInputChange = (fieldName: string, e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target
        setFormData({ ...formData, [fieldName]: value })
    };

    // to close the modal when close button clicked
    const handleClose = () => {
        onClose()
    }

    const footer = (
        <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={handleClose} className="w-24">
                Cancel
            </Button>
            <Button variant="primary" className="w-24" onClick={handleSubmit}>
                submit
            </Button>
        </div>
    );

    const handleDropdownChange =
        (field) => (option) => {
            setFormData((prev) => ({
                ...prev,
                [field]: option?.value || '',
            }));
            // if (errors[field]) {
            //     setErrors((prev: Partial<UserFormData>) => ({
            //         ...prev,
            //         [field]: undefined,
            //     }));
            // }
        };

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            title={mode == 'edit' ? "Edit Branch Details" : "Add New Branch"}
            description={mode == 'edit' ? "Editing the Branch Details" : "Fill in the details to add a new branch"}
            footer={footer}
            size="xl">
            <div className="grid md:grid-cols-2 gap-4 w-full">
                {/* branch name  */}
                <TextInput
                    label="Branch Name"
                    placeholder="Enter the Branch Name"
                    value={formData?.branchname}
                    onChange={(e) => handleInputChange('branchname', e)}
                    required
                    disabled={false}
                />
                {/* branch type  */}
                <RadioButton
                    label="Branch Type"
                    value={{ value: 'Camp', label: 'Camp' }} // object format
                    options={[
                        { value: 'Camp', label: 'Camp', disabled: true },
                        { value: 'City', label: 'City' }, // example of multiple options
                    ]}
                    onChange={(e, option) =>
                        setFormData({ ...formData, branch_type: option.value }) //  use option.value
                    }
                    name="camp"
                    value={{ value: formData?.branch_type }}
                    id="camp"
                    disabled={false}
                />
                {/* ho  */}
                <RadioButton
                    label="Ho"
                    value={{ value: 'Yes', label: 'No' }}
                    options={[
                        { value: 'Yes', label: 'Yes' },
                        { value: 'No', label: 'No' },
                    ]}
                    onChange={(e, option) =>
                        setFormData({ ...formData, ho: option.value })
                    }
                    value={{ value: formData?.ho }}
                    disabled={false}
                    name="ho"
                    id="ho"
                />
                {/* branch city  */}
                <DropdownField
                    label="Branch City"
                    placeholder="Select Branch City"
                    options={branchCityOptions}
                    onChange={handleDropdownChange('branch_city')}
                    required
                    value={branchCityOptions.find(
                        (option: OptionBase) => option.value === formData.branch_city
                    ) || null}
                />

                {/* branch address line  */}
                <TextAreaInput
                    name={"branch_address_line"}
                    label={"Branch Address Line"}
                    placeholder={"Enter the Branch Address Line"}
                    value={formData?.branch_address_line}
                    onChange={(e) => handleInputChange('branch_address_line', e)}
                />
                {/* branch pin zip code  */}
                <TextAreaInput
                    name={"branch_pin_zip_code"}
                    label={"Branch Pin/Zip Code"}
                    placeholder={"Enter the Pin/Zip Code"}
                    value={formData?.branch_pin_zip_code}
                    onChange={(e) => handleInputChange('branch_pin_zip_code', e)}
                />
                {/* branch manager  */}
                <TextInput
                    label="Branch Manager"
                    placeholder="Enter Branch Manager"
                    value={formData.branch_manager}
                    onChange={(e) => handleInputChange('branch_manager', e)}
                    required
                />
                {/* branch manager email id  */}
                <TextInput
                    label="Branch Manager Email Id"
                    placeholder="Enter Branch Manager Email Id"
                    value={formData?.branch_manager_email_id}
                    onChange={(e) => handleInputChange('branch_manager_email_id', e)}
                    required
                />
                {/* branch manager mobile no 1  */}
                <TextInput
                    label="Branch Manager Mobile No 1"
                    placeholder="Enter Phone Number"
                    value={formData?.branch_manager_mobile_no_1}
                    onChange={(e) => handleInputChange('branch_manager_mobile_no_1', e)}
                    required
                />
                {/* branch manager mobile no 1  */}
                <TextInput
                    label="Branch Manager Mobile No 2"
                    placeholder="Enter Phone Number"
                    value={formData.branch_manager_mobile_no_2}
                    onChange={(e) => handleInputChange('branch_manager_mobile_no_2', e)}
                    required
                />
                {/* trust  */}
                <DropdownField
                    label="Select Trust"
                    placeholder="Select Trust"
                    options={trustOptions}
                    onChange={handleDropdownChange('trust')}
                    required
                    value={
                        trustOptions.find(
                            (option: OptionBase) => option.value === formData.trust
                        ) || null
                    }
                />

                {/* branch bank account  */}
                <DropdownField
                    label="Bank Account"
                    placeholder="Select Bank Account"
                    options={branchAccountOptions}
                    onChange={handleDropdownChange('bank_account')}
                    required
                    value={
                        branchAccountOptions.find(
                            (option: OptionBase) => option.value === formData.bank_account
                        ) || null
                    }
                />

            </div>
        </Modal>
    )
}
