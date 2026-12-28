import useInputField from "../Hooks/useInputField";


const HooksForm = () => {

    const [name, nameOnChange] = useInputField('');
    const [email, emailOnChange] = useInputField('');
    const [password, passworOnchange] = useInputField('');

    const handleSubmit = e => {
       e.preventDefault();
       console.log(name, email, password);
    }

    return (
        <div>
            <h1 className="text-3xl mt-4 mb-5 text-fuchsia-500" > 
                <span className="text-cyan-400 border-b-2"> Serial No 5:</span> usehook use in Field Form</h1>

             <form onSubmit={handleSubmit}>
                <input className="border-2 p-2 rounded-2xl w-2/12" defaultValue={name} type="text" onChange={nameOnChange} placeholder="Your name...."
                />
                <br/> <br/> 

                <input className="border-2 p-2 rounded-2xl w-2/12"  defaultValue={email} type="email" onChange={emailOnChange} placeholder="Your email..."
                />
                <br/> <br/>

                <input className="border-2 p-2 rounded-2xl w-2/12" defaultValue={password} type="password" onChange={passworOnchange} placeholder="password..." required
                />
                <br/> <br/>


                <input className="border-2 p-2 rounded-2xl w-2/12"  
                type="submit" value="Submit" 
                />
             </form>
        </div>
    );
};

export default HooksForm;