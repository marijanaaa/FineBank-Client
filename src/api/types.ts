import type { components } from './schema';

type Schemas = components['schemas'];

export type User = Schemas['UserResponseDto'];
export type Account = Schemas['AccountResponseDto'];
export type Accounts = Schemas['AccountsResponseDto'];
export type AccountType = Schemas['AccountType'];
export type BankConnection = Schemas['BankConnectionResponseDto'];
export type BankConnectionStatus = Schemas['BankConnectionStatus'];
export type ConnectBankResult = Schemas['ConnectBankResponseDto'];
export type LinkToken = Schemas['LinkTokenResponseDto'];
export type Transaction = Schemas['TransactionResponseDto'];
export type TransactionPage = Schemas['TransactionPageResponseDto'];
export type TransactionCategory = Schemas['TransactionCategory'];
export type TransactionFilter = Schemas['TransactionFilter'];
export type ComparisonPeriod = Schemas['ComparisonPeriod'];
export type ExpenseComparison = Schemas['ExpenseComparisonResponseDto'];
export type CategoryExpenses = Schemas['CategoryExpensesResponseDto'];
export type Bill = Schemas['BillResponseDto'];
export type BillFrequency = Schemas['BillFrequency'];
export type Goal = Schemas['GoalResponseDto'];
export type GoalSummary = Schemas['GoalSummaryResponseDto'];
export type CategoryLimit = Schemas['CategoryLimitResponseDto'];
export type CategoryLimits = Schemas['CategoryLimitsResponseDto'];
export type SearchResults = Schemas['SearchResponseDto'];
export type LogInRequest = Schemas['LogInRequestDto'];
export type RegisterRequest = Schemas['RegisterRequestDto'];
export type ResetPasswordRequest = Schemas['ResetPasswordRequestDto'];
