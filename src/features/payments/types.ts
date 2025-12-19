export type TransactionStatus = 'SUCCESS' | 'FAILED';
export type PaymentMethod = 'UPI' | 'NETBANKING';

export interface Transaction {
    id: string;
    billId: string;
    amount: number;
    status: TransactionStatus;
    createdAt: string; // ISO Date string
    method: PaymentMethod;
}
