import axios from "axios";
import { useState } from "react"

interface VerificationResponse {
    valid: boolean;
    message?: string;
    issuedBy?: string;
    timestamp?: string;
}

export const Verification = () => {

    const [id, setId] = useState('');
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState<VerificationResponse | null>(null)
    const [error, setError] = useState('');

    const apiUrl = import.meta.env.VITE_VERIFICATION_API_URL;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setResponse(null);
        setError('');

        try{
            const res = await axios.post(`${apiUrl}/verify`, { id });
            setResponse(res.data);
            setId('');
        } catch (err: any) {
            console.log('ERROR: ',err);
            setError(err.response?.data?.error || err.message);
        } finally {
            setLoading(false);
        }

    }

    return (
        <div className="flex flex-col justify-center items-center w-full max-w-md px-4 py-10 bg-white shadow-md rounded-lg">
            <p className="text-xl mb-2">Verify Credential</p>
            <form 
            onSubmit={handleSubmit}
                className="flex flex-col space-y-2 w-full px-8 mb-4"
            >
                <input 
                    type="text" 
                    placeholder="Enter Id to verify"
                    value={id}
                    onChange={e => setId(e.target.value)}
                    className="p-2 border border-gray-200 rounded-md focus:outline-none" 
                    required
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="border border-gray-200 rounded-md p-2 bg-blue-500 hover:bg-blue-600 text-white disabled:bg-gray-400"
                >
                    {loading ? 'Loading...' : 'Verify'}
                </button>
            </form>
            {response && response.timestamp && (
                <div className="text-green-600 text-sm space-y-1">
                    <p>Credential Issued - Yes</p>
                    <p>Worker Id - { response.issuedBy }</p>
                    <p>Timestamp -  { new Date(response.timestamp).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short"}) }</p>
                </div>
            )}
            {response && response.message && (
                <div className="text-yellow-600 text-sm space-y-1">
                    <p>{ response.message }</p>
                </div>
            )}
            {error && <p className="text-red-500 text-sm">{error}</p>}
        </div>
    )
}