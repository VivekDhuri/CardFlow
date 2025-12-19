import { storage } from '../storage/mmkv';
import { StorageKeys } from '../storage/keys';
import { User } from '../../features/auth/types';
import { Bill, CreditCard } from '../../features/cards/types';
import { Transaction } from '../../features/payments/types';
import { v4 as uuidv4 } from 'uuid';
import 'react-native-get-random-values';

interface DB {
    users: User[];
    cards: CreditCard[];
    bills: Bill[];
    transactions: Transaction[];
}

const INITIAL_DB: DB = {
    users: [],
    cards: [],
    bills: [],
    transactions: [],
};

class MockServer {
    private db: DB;

    constructor() {
        this.db = this.loadDB();
    }

    private loadDB(): DB {
        const json = storage.getString(StorageKeys.MOCK_DB);
        if (json) {
            return JSON.parse(json);
        }
        return INITIAL_DB;
    }

    private saveDB() {
        storage.set(StorageKeys.MOCK_DB, JSON.stringify(this.db));
    }

    private delay(ms: number) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async login(mobile: string, otp: string): Promise<{ user: User; token: string }> {
        await this.delay(500);
        if (otp !== '123456') {
            throw new Error('Invalid OTP');
        }

        let user = this.db.users.find(u => u.mobile === mobile);
        if (!user) {
            user = {
                id: uuidv4(),
                mobile,
                createdAt: new Date().toISOString(),
                salaryDate: 1, // Default
                points: 0,
            };
            this.db.users.push(user);
            this.saveDB();
        }
        return { user, token: 'mock-token-' + user.id };
    }

    async getCards(): Promise<CreditCard[]> {
        await this.delay(300);
        return this.db.cards;
    }

    async addCard(card: Omit<CreditCard, 'id' | 'createdAt'>): Promise<CreditCard> {
        await this.delay(500);
        const newCard: CreditCard = { ...card, id: uuidv4(), createdAt: new Date().toISOString() };
        this.db.cards.push(newCard);
        this.saveDB();
        return newCard;
    }

    async getBills(): Promise<Bill[]> {
        await this.delay(300);
        return this.db.bills;
    }

    async addBill(bill: Omit<Bill, 'id' | 'status'>): Promise<Bill> {
        await this.delay(500);
        const newBill: Bill = { ...bill, id: uuidv4(), status: 'UNPAID' };
        this.db.bills.push(newBill);
        this.saveDB();
        return newBill;
    }

    async payBill(billId: string, amount: number): Promise<Transaction> {
        await this.delay(1000);
        const bill = this.db.bills.find(b => b.id === billId);
        if (!bill) throw new Error('Bill not found');

        // Simulate random failure (10% fail)
        const success = Math.random() > 0.1;

        const transaction: Transaction = {
            id: uuidv4(),
            billId,
            amount,
            status: success ? 'SUCCESS' : 'FAILED',
            createdAt: new Date().toISOString(),
            method: 'UPI',
        };

        if (success) {
            bill.status = 'PAID';

            // Award points
            const user = this.db.users[0]; // Assuming single user for MVP
            if (user) {
                user.points = (user.points || 0) + 10;
            }
            this.saveDB();
        }

        // Always save transaction, even if failed
        this.db.transactions.push(transaction);
        this.saveDB();

        if (!success) {
            throw new Error('Payment Failed');
        }
        return transaction;
    }

    async getTransactions(): Promise<Transaction[]> {
        await this.delay(300);
        return this.db.transactions;
    }

    async updateUser(updates: Partial<User>): Promise<User> {
        await this.delay(300);
        const user = this.db.users[0];
        if (!user) throw new Error('User not found');
        Object.assign(user, updates);
        this.saveDB();
        return user;
    }

    // For planner
    async getUser(): Promise<User | undefined> {
        await this.delay(100);
        return this.db.users[0];
    }
}

export const mockServer = new MockServer();
