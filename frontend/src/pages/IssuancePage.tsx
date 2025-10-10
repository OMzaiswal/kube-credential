import axios from "axios";
import { useState } from "react";

interface CredentialResponse {
    message: string;
    credential?: {
      id: string;
      name: string;
      email: string;
      issuedAt: string;
      issuedBY: string;
    };
    issuedBy?: string;
  }

export const Issuance = () => {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState<CredentialResponse |any>(null);

    const apiUrl = import.meta.env.VITE_ISSUANCE_API_URL;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true)
        setResponse(null);
        setError('');
        try {
            const res = await axios.post(`${ apiUrl }/issue`, { name, email});
            // console.log("Hello")
            setResponse(res.data);
            setName('');
            setEmail('');
        } catch (err: any) {
            // console.log('ERROR: ',err);
            setError(err.response?.data?.error || err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex flex-col justify-center items-center w-full max-w-md px-4 py-10 bg-white shadow-md rounded-lg">
            <p className="text-xl mb-2">Issue Credential</p>
            <form 
                onSubmit={handleSubmit}
                className="flex flex-col space-y-2 w-full px-8 mb-4"
            >
                <input 
                    type="text" 
                    placeholder="Enter your name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="p-2 border border-gray-200 rounded-md focus:outline-none" 
                    required
                />
                <input 
                    type="email"  
                    placeholder="Email" 
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="p-2 border border-gray-200 rounded-md focus:outline-none"
                    required
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="border border-gray-200 rounded-md p-2 bg-blue-500 hover:bg-blue-600 text-white disabled:bg-gray-400"
                >
                    {loading ? 'Loading...' : 'Issue'}
                </button>
            </form>
            {response && response.credential && (
                <div className="text-green-600 text-sm space-y-1">
                    <p>{ response.message }</p>
                    <p>Credential Id: { response.credential.id }</p>
                </div>
            )}
            {response && response.issuedBy && (
                <div className="text-yellow-600 text-sm space-y-1">
                    <p>{ response.message }</p>
                    <p>Worker: { response.issuedBy }</p>
                </div>
            )}
            {error && <p className="text-red-500 text-sm">{error}</p>}
        </div>
    )
}