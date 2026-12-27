import { useRef } from "react";


const UncontrolledField = () => {

    const nameRef = useRef('');
    const emailRef = useRef('');
    const passwordRef = useRef('');
    

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(emailRef.current.value);
        const email= emailRef.current.value;
        const password = passwordRef.current.value;
        const name = nameRef.current.value;
        console.log(name, email, password);
    }
    return (
        <div>
            <h1 className="text-3xl mt-4 mb-5 text-fuchsia-500" > 
                <span className="text-cyan-400 border-b-2"> Serial No 4:</span> UnControlled Field Form</h1>

             <form onSubmit={handleSubmit}>
                <input className="border-2 p-2 rounded-2xl w-2/12" ref={nameRef}  type="text" name="" 
                placeholder="Your name..." 
                />
                <br/> <br/> 

                <input className="border-2 p-2 rounded-2xl w-2/12" ref={emailRef} type="email" name="" 
                placeholder="Your email..." 
                />
                <br/> <br/>

                <input className="border-2 p-2 rounded-2xl w-2/12" ref={passwordRef} type="password" name="" 
                placeholder="password..." 
                />
                <br/> <br/>


                <input className="border-2 p-2 rounded-2xl w-2/12"  
                type="submit" value="Submit" 
                />
             </form>
        </div>
    );
};

export default UncontrolledField;