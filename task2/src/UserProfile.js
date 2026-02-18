import React, {useEffect, useState} from "react";

function UserProfile({userId=1}) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect (() => {
        const abortController=new AbortController();
        setLoading(true);
        setError(null);
        
        fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
            signal: abortController.signal,
        })
        .then((res) => {
            if (!res.ok) {
                throw new Error("failed to load user data");
            }
            return res.json();
        })
        .then((data) => {
            setUser(data);
            setLoading(false);
        })
        .catch((err)=> {
            if (err.name === "AbortError") return;
            setError(err.message || "Unknown error");
            setLoading(false);
        });
        return () => {
            abortController.abort();
        };
    }, [userId]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p style={{color:"red"}}>Error: {error}</p>;
    if (!user) return <p>No user data</p>;

    return (
        <div style={{border: "1px solid gray", padding: "10px", marginTop: "10px"}}>
            <h2>User Profile</h2>
            <p><b>ID:</b> {user.id}</p>
            <p><b>Name:</b> {user.name}</p>
            <p><b>Email</b> {user.email}</p>
            <p><b>phone:</b> {user.phone}</p>
            <p><b>Company:</b> {user.company?.name}</p>
        </div>
    );
}

export default UserProfile;