import { useState } from "react";
import ProductForm from "./ProductForm";
import ProductTable from "./ProductTable";


const ProductManagement = () => {

       const [products, setProducts] = useState([]);

    // Add Product
    const handleAddProduct = (newProduct) => {
        const productWithId = {
            ...newProduct,
            id: Date.now()
        };

        setProducts([...products, productWithId]);
    };

    // Delete Product
    const handleDeleteProduct = (id) => {
        const remainingProducts = products.filter(
            product => product.id !== id
        );

        setProducts(remainingProducts);
    };

    // Edit Product
    const handleEditProduct = (product) => {

        const name = window.prompt("Enter Product Name:", product.name);

        if (name === null) return;

        const price = window.prompt("Enter Product Price:", product.price);

        if (price === null) return;

        const quantity = window.prompt(
            "Enter Product Quantity:",
            product.quantity
        );

        if (quantity === null) return;

        if (!name.trim() || price.trim() === "" || quantity.trim() === "") {
            alert("All fields are required");
            return;
        }

        if (Number(price) < 0 || Number(quantity) < 0) {
            alert("Price and quantity cannot be negative");
            return;
        }

        const updatedProduct = {
            ...product,
            name: name.trim(),
            price: Number(price),
            quantity: Number(quantity)
        };

        const updatedProducts = products.map(item =>
            item.id === product.id ? updatedProduct : item
        );

        setProducts(updatedProducts);
    };

    return (
        <div className="p-5">

            <ProductForm
                handleAddProduct={handleAddProduct}
            />

            <ProductTable
                products={products}
                onDeleteProduct={handleDeleteProduct}
                onEditProduct={handleEditProduct}
            />

        </div>
    );
};

export default ProductManagement;