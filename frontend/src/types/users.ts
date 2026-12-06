export interface CreateAccountDetails {
    email: string;
    username: string;
    password_hash: string;
    first_name: string;
    last_name: string;
    dob: string;
    belt_rank: string;
    stripe_no: number;
}

export interface CreateAccountResponse {
    id: string;
}