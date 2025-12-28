import { useEffect, useState } from 'react';
import { useActiveAccount, useActiveWalletConnectionStatus, useConnect, useDisconnect, useProfiles } from 'thirdweb/react';
import { signInWithWeb3, signOut as supabaseSignOut, getCurrentUser, generateSIWEMessage } from '../services/auth.service';
import { useActiveWallet } from 'thirdweb/react';
import { createWallet } from "thirdweb/wallets";
import { client, chain } from "../lib/thirdweb";
import useSigninMessageStore from '../stores/useSigninMessageStore';

export const useWeb3Auth = () => {
    const activeAccount = useActiveAccount();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const status = useActiveWalletConnectionStatus();
    const wallet = useActiveWallet();
    const { data: profiles } = useProfiles({
        client: client,
    });
    const { isConnecting, connect } = useConnect();
    const { disconnect } = useDisconnect();
    const { setIsLoading, setSignedMessage, message, signedMessage, timestamp } = useSigninMessageStore();
    // Check if user is already authenticated
    useEffect(() => {
        const checkAuth = async () => {
            const user = await getCurrentUser();
            if (!!user) {
                setIsLoading(false);
                setIsAuthenticated(true);
                console.log("User is authenticated.");
            }
        };
        checkAuth();
    }, []);

    useEffect(() => {
        if (activeAccount && signedMessage)
            setIsLoading(true);
        else if (isConnecting || status === "connecting")
            setIsLoading(true);
        else
            setIsLoading(false);
    }, [isConnecting, status, activeAccount, signedMessage]);

    // Fix wrong wallet connection.
    useEffect(() => {
        // console.log("Wallet changed:", wallet?.id);
        if (wallet?.id == "smart") {
            connect(async () => {
                const wallet = createWallet('io.metamask');
                await wallet.connect({ client, chain });
                return wallet;
            })
        }
    }, [wallet]);

    useEffect(() => {
        if (!isAuthenticated && (activeAccount && wallet) && (wallet.id == 'io.metamask' || profiles)) {
            const signMsgToSigninWithWeb3 = async () => {
                setIsLoading(true);
                let messageToSigned: string;
                let signature: `0x${string}`;
                let now: number;
                if (!signedMessage || !timestamp || !message) {
                    const { message: message_, timestamp: timestamp_ } = generateSIWEMessage(activeAccount.address);
                    messageToSigned = message_;
                    signature = await activeAccount.signMessage({ message: message_ });
                    now = timestamp_;
                    setSignedMessage(messageToSigned, signature, now);
                } else {
                    messageToSigned = message;
                    signature = signedMessage;
                    now = timestamp;
                }
                const signerAddr: string = activeAccount.address;

                await signInWithWeb3({
                    address: signerAddr,
                    message: messageToSigned,
                    signature,
                }).catch(err => {
                    console.error(err);
                    if (wallet) {
                        disconnect(wallet);
                    }
                }).finally(() => setIsLoading(false));
                console.log("Signed in successfully.");
            }

            signMsgToSigninWithWeb3().catch(err => {
                console.error(err);
                if (wallet) {
                    disconnect(wallet);
                }
                setIsLoading(false);
            });
        }
    }, [activeAccount, wallet, profiles, signedMessage, timestamp, isAuthenticated]);
};
