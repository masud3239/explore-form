import { useState } from "react";


const ControlledField = () => {
    const [name, setName] =useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] =useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(name, email, password);
        
        if(password.length < 6) {
            setError('Password must be 6 charactor or longer.');
        }
        else {
            setError('');
        }
    }

    const handleNameOnChange = e => {
        e.preventDefault();
        setName(e.target.value);
    }

    const handleEmailOnChange = e => {
        e.preventDefault();
        setEmail(e.target.value);
    }

    const handlePasswordOnChange = (e) => {
        console.log(e.target.value);
        setPassword(e.target.value);

        if(password.length < 6) {
            setError('Password must be 6 charactor or longer.');
        }
        else {
            setError('');
        }
    }

    return (
        <div>
             <h1 className="text-3xl mt-4 mb-5 text-fuchsia-500" > <span className="text-cyan-400 border-b-2"> Serial No 3:</span> Controlled Field Form</h1>

             <form onSubmit={handleSubmit}>
                <input className="border-2 p-2 rounded-2xl w-2/12"  type="text"  
                placeholder="Your name..." onChange={handleNameOnChange} defaultValue={name} 
                />
                <br/> <br/> 

                <input className="border-2 p-2 rounded-2xl w-2/12"  type="email" 
                placeholder="Your email..." onChange={handleEmailOnChange} defaultValue={email} 
                />
                <br/> <br/>

                <input className="border-2 p-2 rounded-2xl w-2/12"  type="password" 
                placeholder="password..." onChange={handlePasswordOnChange}  defaultValue={password} 
                />
                <br/> <br/>


                <input className="border-2 p-2 rounded-2xl w-2/12"  
                type="submit" value="Submit" 
                />
             </form>
             <p style={{color: 'red'}}>
                <small>{error}</small>
             </p>
        </div>
    );
};

export default ControlledField;