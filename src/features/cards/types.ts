export interface CreditCard {
    id: string;
    bankName: string;
    last4: string;
    nickname: string;
    statementDay: number;
    dueDay: number;
    createdAt: string;
}

export type BillStatus = 'UNPAID' | 'PAID' | 'OVERDUE';

export interface Bill {
    id: string;
    cardId: string;
    statementDate: string; // ISO Date string
    dueDate: string; // ISO Date string
    totalDue: number;
    minimumDue: number;
    status: BillStatus;
}
