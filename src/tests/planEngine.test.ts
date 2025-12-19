import { generatePlan } from '../features/planner/logic/planEngine';
import { Bill } from '../features/cards/types';
import { User } from '../features/auth/types';

describe('planEngine', () => {
    const mockUser: User = {
        id: '1', mobile: '123', createdAt: '', points: 0,
        salaryDate: 5
    };

    const mockBill: Bill = {
        id: 'b1', cardId: 'c1', statementDate: '2023-01-01', dueDate: '2023-01-20',
        totalDue: 10000, minimumDue: 500, status: 'UNPAID'
    };

    it('recommends paying full if salary is before due date', () => {
        // Salary 5th, Due 20th.
        const plan = generatePlan(mockBill, mockUser);
        expect(plan.actions.length).toBe(1);
        expect(plan.actions[0].amount).toBe(10000);
        expect(plan.summary).toContain('Pay full');
    });

    it('recommends split payment if salary is after due date', () => {
        // Salary 25th, Due 20th.
        const lateSalaryUser = { ...mockUser, salaryDate: 25 };
        const plan = generatePlan(mockBill, lateSalaryUser);

        expect(plan.actions.length).toBe(2);
        expect(plan.actions[0].amount).toBe(500); // Min
        expect(plan.actions[0].description).toContain('minimum');

        expect(plan.actions[1].amount).toBe(9500); // Remaining
        expect(plan.actions[1].description).toContain('before due');
    });
});
