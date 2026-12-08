'use client';

import { useState } from "react";
import { authClient } from "../lib/auth-client";

export function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await authClient.signIn.email({
                email,
                password,
            });
        }
        catch(err) {
            console.error("Sign in failed", err);
        }
        finally {
            setIsLoading(false);
        }
    };
    

    return (
        <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
            <h2 className="text-2xl font-bold">Sign In</h2>
            <div>
                <label htmlFor="email" className="block text-sm font-medium"></label>
                email
                <input 
                    type="email"
                    id="email"
                    value={email}
                    required
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                />
            </div>
            <h2 className="text-2xl font-bold">Password</h2>
            <div>
                <label htmlFor="password" className="block text-sm font-medium"></label>
                password
                <input 
                    type="password"
                    id="password"
                    value={password}
                    required
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                />
            </div>
            <button type="submit" disabled={isLoading} className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 cursor-pointer">
                { isLoading? "Signing In..." : "Sign In"}
            </button>
        </form>
    )
}


export function SignUpForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await authClient.signUp.email({
                email,
                password,
                name,
            });
        }
        catch(err) {
            console.error("Sign up failed", err);
        }
        finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
            <h2 className="text-2xl font-bold">Sign Up</h2>
            <div>
                <label htmlFor="name" className="block text-sm font-medium"></label>
                Name
                <input 
                    type="text"
                    id="name"
                    value={name}
                    required
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                />
            </div>
            <div>
                <label htmlFor="name" className="block text-sm font-medium"></label>
                Email
                <input 
                    type="email"
                    id="email"
                    value={email}
                    required
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                />
            </div>
            <div>
                <label htmlFor="password" className="block text-sm font-medium"></label>
                password
                <input 
                    type="password"
                    id="password"
                    value={password}
                    required
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                />
            </div>
            <button 
                type="submit" 
                disabled={isLoading} 
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
            >
                { isLoading? "Signing Up..." : "Sign Up"}
            </button>
        </form>
    )
}

