import { createThirdwebClient } from 'thirdweb'
import { soneiumMinato } from "thirdweb/chains";

const clientId = import.meta.env.VITE_THIRDWEB_CLIENT_ID

if (!clientId) {
    throw new Error('Missing VITE_THIRDWEB_CLIENT_ID environment variable')
}

export const client = createThirdwebClient({
    clientId,
})

export const chain = soneiumMinato;