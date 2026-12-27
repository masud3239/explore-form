

const SimpleForm = () => {

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(e.target.name.value);
        console.log(e.target.email.value);
    }

    return (
        <div>
            <h1 className="text-3xl mt-4 mb-5 text-fuchsia-500"> <span className="text-cyan-400 border-b-2"> Serial No 1:</span> Simple Form</h1>

            <form onSubmit={handleSubmit}>
                <input className="border-2 p-2 rounded-2xl w-2/12"  type="text" name="name" placeholder="Your name..." />
                <br/> <br/> 
                <input className="border-2 p-2 rounded-2xl w-2/12"  type="email" name="email" placeholder="Your email..." />
                <br/> <br/>
                <input className="border-2 p-2 rounded-2xl w-2/12"  type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default SimpleForm;
