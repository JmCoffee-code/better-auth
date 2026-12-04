'use client';

import { useState } from "react";

export function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
            <h2 className="text-2xl font-bold">Sign In</h2>
            <div>
                <label htmlFor="email" className="block text-sm font-medium"></label>
                input
                <input 
                    type="email"
                    id="email"
                    value={email}
                    required
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                />
            </div>
        </form>
    )
}