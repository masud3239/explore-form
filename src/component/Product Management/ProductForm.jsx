import { useState } from "react";


const ProductForm = ({handleAddProduct}) => {

    const [error, setError] = useState('');

    const handleProductSubmit = e => {
        e.preventDefault();
    const name = e.target.name.value;
    const price = e.target.price.value;
    const quantity = e.target.quantity.value;
    // console.log(name, price, quantity);

        if(name.length === 0) {
            setError('Please provide a product name');
            return;
        }
        else if(price.length === 0) {
            setError('please provide a price');
            return;
        }
        else if(price < 0) {
            setError('Price can not be negative');
            return;
        }
        else {
            setError('');
        }

    const newProduct = {
        name,
        price,
        quantity
    }
    // console.log(newProduct);
    
      handleAddProduct(newProduct);
   
        
    }
    return (
        <div>
          <h1 className="text-3xl mt-4 mb-5 text-fuchsia-500"> <span className="text-cyan-400 border-b-2"> Serial No 6:</span> Product Management Form</h1>

          <h2 className="mb-2">Add a Product</h2>

            <form onSubmit={handleProductSubmit}>
                <input className="border-2 p-2 rounded-2xl w-2/12"  type="text" name="name" placeholder="Product Name" />
                <br/> <br/> 
                <input className="border-2 p-2 rounded-2xl w-2/12"  type="text" name="price" placeholder="Product Price" />
                <br/> <br/>
                <input className="border-2 p-2 rounded-2xl w-2/12"  type="text" name="quantity" placeholder="Product Quantity" />
                <br/> <br/>
                <input className="border-2 p-2 rounded-2xl w-2/12"  type="submit" value="Submit" />
            </form>
            <p style={{color: 'red'}}><small>{error}</small></p>
        </div>
    );
};

export default ProductForm;