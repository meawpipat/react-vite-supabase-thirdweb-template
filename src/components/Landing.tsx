import { useActiveAccount } from "thirdweb/react"
import GoogleSignInButton from "./ConnectInApp/GoogleSignInButton"
import useSigninMessageStore from "../stores/useSigninMessageStore"
import Spinner from "./Spinner"

export default function Landing() {
    const account = useActiveAccount()
    const { isLoading } = useSigninMessageStore();

    return (
        <div className="z-10 w-full max-w-md mx-4">
            {!account ? (
                <div className="flex flex-col items-center gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <div className="text-center space-y-2">
                        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-300 via-white to-purple-300 bg-clip-text text-transparent drop-shadow-lg">
                            Blind Voting
                        </h1>
                        <p className="text-zinc-400 text-lg font-light">
                            Secure & Anonymous Voting System
                        </p>
                    </div>
                    <div className="scale-125">
                        {isLoading ? (
                            <Spinner size='md' color="white" />
                        ) : (
                            <GoogleSignInButton />
                        )}
                    </div>
                </div>
            ) : (
                <div className="flex flex-col gap-4 p-8 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
                    <h2 className="text-2xl font-bold text-center">Welcome!</h2>
                    <div className="space-y-2">
                        <p className="text-sm text-zinc-400">Wallet Address:</p>
                        <p className="font-mono text-sm bg-black/30 p-3 rounded-lg break-all">
                            {account.address}
                        </p>
                    </div>
                </div>
            )}
        </div>
    )
}