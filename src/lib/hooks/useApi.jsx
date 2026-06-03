'use client'

import { useState } from 'react';

const useApiReq = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState(null);

    const request = async (url, method = 'GET', body = null) => {
        setLoading(true);
        setErr(null);

        try {
            const res = await fetch(url, {
                method,
                headers: body ? { 'Content-Type': 'application/json' } : undefined,
                body: body ? JSON.stringify(body) : undefined,
            });

            let result = null;

            try {
                result = await res.json();
            } catch {
                result = null;
            }
            console.log('-----------result-----------')
            console.log(result)
            console.log(res)
            if (!res.ok) {

                const error = result || { message: 'Something went wrong' };
                setErr(error);
                setData(null);
                throw error; // 👈 important
            }

            setData(result);
            return result; // 👈 important

        } catch (error) {
            console.log('-----------error-----------')
            console.log(error)
            setErr(error);
            setData(null);
            throw error; // 👈 allows caller handling
        } finally {
            setLoading(false);
        }
    };

    return { request, data, loading, err };
};

export default useApiReq;