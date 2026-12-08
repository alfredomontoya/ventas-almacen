export type Employee = {
  id: number;
  code: string;
  ci: string | null;
  first_name: string;
  last_name: string;
  email: string | null;
  phone: string | null;
  active: boolean;
  area_id: number | null;
  position_id: number | null;
  area: string | null;
  position: string | null;
};

export const emptyEmployee = {
  code: '',
  ci: '',
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  area_id: '',
  position_id: '',
  active: true
};

export type EmployeeFormData = typeof emptyEmployee;
