import { useState } from "react";


const ControlledField = () => {

    const [password, setPassword] = useState('');
    const [error, setError] =useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('submitted');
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
                <input className="border-2 p-2 rounded-2xl w-2/12"  type="text" name="name" 
                placeholder="Your name..." required
                />
                <br/> <br/> 

                <input className="border-2 p-2 rounded-2xl w-2/12"  type="email" name="email" 
                placeholder="Your email..." required
                />
                <br/> <br/>

                <input className="border-2 p-2 rounded-2xl w-2/12"  type="password" name="password" 
                placeholder="password..." onChange={handlePasswordOnChange}  defaultValue={password} required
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