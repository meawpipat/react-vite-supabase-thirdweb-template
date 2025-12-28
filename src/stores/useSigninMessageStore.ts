import { create } from "zustand";
import { persist, createJSONStorage } from 'zustand/middleware'

type State = {
    isLoading: boolean;
    message: string | null;
    signedMessage: `0x${string}` | null;
    timestamp: number;
}

type Action = {
    // setFirebaseToken: (value: string) => void;
    setIsLoading: (value: boolean) => void;
    setSignedMessage: (message_: string, signedMessage_: `0x${string}` | null, timestamp_: number) => void;
    clearStore: () => void;
}

const initialState: State = {
    isLoading: false,
    message: null,
    signedMessage: null,
    timestamp: 0,
}

const useSigninMessageStore = create<State & Action>()(
    persist(
        (set, get) => ({
            ...initialState,
            // setFirebaseToken: (value: string) => {set({idToken: value})},
            setIsLoading: (value: boolean) => set({ isLoading: value }),
            setSignedMessage: (message_: string, signedMessage_: `0x${string}` | null, timestamp_: number) => set({ message: message_, signedMessage: signedMessage_, timestamp: timestamp_ }),
            clearStore: () => set(initialState),
        }),
        {
            name: 'signin-message-storage',
            storage: createJSONStorage(() => sessionStorage),
            partialize: (state) => ({
                signedMessage: state.signedMessage,
                signedTimestamp: state.timestamp,
            }),
        }
    )
);

export default useSigninMessageStore;