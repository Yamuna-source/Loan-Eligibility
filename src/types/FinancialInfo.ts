export interface Expense{
    rent: number;
    groceries:number;
    utilities:number;
}

export interface Dependent {
    name:string;
    age:string;
}

export interface FinancialInfo{
    id?:number;
    income: number;
    expenses: Expense;
    dependents:Dependent[];
    creditScore:number;
}