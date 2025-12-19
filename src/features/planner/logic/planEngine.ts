import { Bill } from '../../cards/types';
import { User } from '../../auth/types';
import { getDate, setDate, addMonths, isAfter, subDays, formatIso } from 'date-fns';

export interface PlanRecommendation {
    billId: string;
    actions: {
        date: string; // ISO
        amount: number;
        description: string;
    }[];
    summary: string;
}

export const generatePlan = (bill: Bill, user: User): PlanRecommendation => {
    const dueDate = new Date(bill.dueDate);
    const dueDay = getDate(dueDate);
    const salaryDay = user.salaryDate;

    // Simple heuristic defined in requirements:
    // If salaryDate (day) is before dueDate (day) -> Pay full on salary.
    // Else -> Split payment.

    if (salaryDay < dueDay) {
        // Calculate specific date: Same month as due date, on salary day.
        const payDate = setDate(dueDate, salaryDay);

        return {
            billId: bill.id,
            summary: `Good Timing. Pay full on your salary day.`,
            actions: [{
                date: payDate.toISOString(),
                amount: bill.totalDue,
                description: `Pay full amount on ${salaryDay}th`
            }]
        };
    } else {
        // Split payment
        // Pay Min Now
        // Pay Rest 3 days before due
        const remaining = bill.totalDue - bill.minimumDue;
        const secondPaymentDate = subDays(dueDate, 3);

        return {
            billId: bill.id,
            summary: `Cash flow optimization needed.`,
            actions: [
                {
                    date: new Date().toISOString(),
                    amount: bill.minimumDue,
                    description: "Pay minimum due immediately to avoid late fees"
                },
                {
                    date: secondPaymentDate.toISOString(),
                    amount: remaining,
                    description: "Pay remaining balance 3 days before due"
                }
            ]
        };
    }
};
