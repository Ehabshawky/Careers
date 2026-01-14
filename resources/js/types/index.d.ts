export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string;
    role: string; // Legacy column
    permissions: string[];
    roles: string[];
    created_at: string;
}

export type PageProps<T extends Record<string, unknown> = Record<string, unknown>> = T & {
    auth: {
        user: User;
    };
};
