import React, {useState} from "react";
import UserProfile from "./UserProfile";

function UserProfileApp () {
    const [userId, setUserId] = useState(1);
    const handleRefresh = () => {
        const randomId = Math.floor(Math.random() * 10) +1;
        setUserId(randomId);
    };
    return (
        <div>
            <h2> User loader (useeffect)</h2>
            <div style={{display: "flex", gap: "9px", flexWrap: "wrap"}}>
                <button onCLick={() => setUserId(1)}>User 1</button>
                <button onCLick={() => setUserId(2)}>User 2</button>
                <button onCLick={() => setUserId(3)}>User 3</button>
                <button onCLick={handleRefresh}>Refresh (random)</button>
            </div>

            <UserProfile userId={userId}/>
        </div>
    );
}
export default UserProfileApp;