export interface Branch {
  id: number;
  branch_name: string;
  branch_city?: string;
  branch_address1?: string;
  branch_address2?: string;
  branch_address3?: string;
  branch_pincode?: string;
  branch_manager?: string;
  is_active?: number;
}

export interface BranchResponse {
  id: number;
  name: string;
  branch_type_id: number;
  trust_id: number;
  camp_id: number;
  is_headquarters: boolean;
  city: string;
  address_line_1: string | null;
  address_line_2: string | null;
  address_line_3: string | null;
  pincode: string | null;
  manager: string | null;
  is_active: number;
  created_by: number;
  created_date: string;
  modified_by: number | null;
  modified_date: string;
}
