
import Cousin from "./Cousin";

const Uncle = () => {
    return (
        <div>
            <h3>Uncle</h3>
             <section className="flex">
                <Cousin name='Rumi'></Cousin>
                <Cousin name='Mitu'></Cousin>
            </section>
        </div>
    );
};

export default Uncle;