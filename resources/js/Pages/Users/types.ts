export type PayloadValue =
  string | number | boolean | null | undefined | PayloadValue[] | { [key: string]: PayloadValue };

export type UserRow = {
  id: number;
  name: string;
  username: string;
  email: string;
  active: boolean;
  role: string | null;
  employee: string | null;
  employee_id: number | null;
};

export type UserFormData = ReturnType<typeof emptyForm>;

export function emptyForm() {
  return {
    name: '',
    username: '',
    email: '',
    password: '',
    password_confirmation: '',
    role: '',
    active: true,
    employee_id: '',
    employee: {
      code: '',
      ci: '',
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      area_id: '',
      position_id: '',
      active: true
    }
  };
}
