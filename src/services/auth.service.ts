import { supabase } from '../lib/supabase';
import { chain } from '../lib/thirdweb';

export interface SignInWithWeb3Params {
    address: string;
    message: string;
    signature: `0x${string}`;
}

export interface SignInWithWeb3Result {
    success: boolean;
    user?: any;
    session?: any;
    error?: string;
}

/**
 * Sign in with Ethereum wallet using message signature
 * @param address - Ethereum wallet address
 * @param message - Message that was signed
 * @param signature - Hex signature of the message
 */
export async function signInWithWeb3({
    address,
    message,
    signature,
}: SignInWithWeb3Params): Promise<SignInWithWeb3Result> {
    try {
        const { data, error } = await supabase.auth.signInWithWeb3({
            chain: 'ethereum',
            message,
            signature,
        });

        if (error) {
            console.error('Web3 sign in error:', error);
            return {
                success: false,
                error: error.message,
            };
        }

        return {
            success: true,
            user: data.user,
            session: data.session,
        };
    } catch (err) {
        console.error('Unexpected error during Web3 sign in:', err);
        return {
            success: false,
            error: err instanceof Error ? err.message : 'Unknown error',
        };
    }
}

/**
 * Generate a Sign-In with Ethereum (SIWE) message
 * @param address - Ethereum wallet address
 * @param domain - Domain requesting the sign in
 */
export function generateSIWEMessage(address: string, domain: string = window.location.host): { message: string, timestamp: number } {
    const now = new Date();
    const issuedAt = now.toISOString();
    const nonce = Math.random().toString(36).substring(2, 15);

    const message = `${domain} wants you to sign in with your Ethereum account:
${address}

URI: ${window.location.origin}
Version: 1
Chain ID: ${chain.id}
Nonce: ${nonce}
Issued At: ${issuedAt}`;

    return { message, timestamp: now.getTime() };
}

/**
 * Sign out the current user
 */
export async function signOut(): Promise<{ success: boolean; error?: string }> {
    try {
        const { error } = await supabase.auth.signOut();

        if (error) {
            return {
                success: false,
                error: error.message,
            };
        }

        return { success: true };
    } catch (err) {
        return {
            success: false,
            error: err instanceof Error ? err.message : 'Unknown error',
        };
    }
}

/**
 * Get the current authenticated user
 */
export async function getCurrentUser() {
    try {
        const { data: { user }, error } = await supabase.auth.getUser();

        if (error) {
            console.error('Error getting current user:', error);
            return null;
        }

        return user;
    } catch (err) {
        console.error('Unexpected error getting current user:', err);
        return null;
    }
}

/**
 * Get the current session
 */
export async function getSession() {
    try {
        const { data: { session }, error } = await supabase.auth.getSession();

        if (error) {
            console.error('Error getting session:', error);
            return null;
        }

        return session;
    } catch (err) {
        console.error('Unexpected error getting session:', err);
        return null;
    }
}
