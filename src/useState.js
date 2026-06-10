import { useState } from 'react';

const App = () => {
    const [myName, setMyName] = useState("Fantom");
    
    const changeName = () => {
        let val = myName;
        if (val == "Fantom") {
            setMyName("SlenderMan");
        } else {
            setMyName("Fantom");
        }
    }
    
    return (
        <div>
            <h1>{myName}</h1>
            <button onClick={changeName}>Change Name</button>
        </div> 
    )
}

export default App;