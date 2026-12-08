export type CreditFilters = {
  q: string;
  status: string | null;
  from: string | null;
  to: string | null;
};

export type CreditAlertRecord = {
  id: number;
  credit_id: number;
  credit_number: string | null;
  customer_name: string | null;
  due_date: string;
  total_amount: string;
  paid_amount: string;
  balance: string;
};

export type CreditAlerts = {
  overdue: CreditAlertRecord[];
  upcoming: CreditAlertRecord[];
};

export type CreditReportTotals = {
  credits_count: number;
  portfolio: string;
  overdue_count: number;
  overdue_amount: string;
  received: string;
};

export type CreditRecord = {
  id: number;
  number: string;
  sale_number: string | null;
  customer_name: string | null;
  customer_id: number;
  start_date: string;
  first_due_date: string;
  next_due_date: string | null;
  frequency: string;
  installments_count: number;
  installment_amount: string;
  down_payment: string;
  principal_amount: string;
  interest_rate: string;
  interest_total: string;
  total_amount: string;
  paid_amount: string;
  balance: string;
  status: string;
  overdue_count: number;
  user_name: string | null;
};

export type CreditInstallmentRecord = {
  id: number;
  number: number;
  due_date: string;
  principal_amount: string;
  interest_amount: string;
  total_amount: string;
  paid_principal: string;
  paid_interest: string;
  paid_amount: string;
  balance: string;
  status: string;
};

export type CreditPaymentRecord = {
  id: number;
  method: string;
  amount: string;
  reference: string | null;
  status: string;
  paid_at: string | null;
  reversed_at: string | null;
  reversal_reason: string | null;
  user_name: string | null;
};

export type CreditDetailRecord = CreditRecord & {
  notes: string | null;
  annulled_at: string | null;
  annulled_by_name: string | null;
  customer: {
    document_type: string | null;
    document_number: string | null;
    phone: string | null;
    email: string | null;
  };
  sale_total: string;
  installments: CreditInstallmentRecord[];
  payments: CreditPaymentRecord[];
};

export type CreditPaymentFormValues = {
  method: 'cash' | 'qr';
  amount: string;
  reference: string;
  notes: string;
};
