


// const ProductTable = ({ products }) => {
//     return (
//         <div>
//             <h3>Products: {products.length}</h3>

//             <table className="table-auto border-collapse border border-gray-400 w-full">
//                 <thead>
//                     <tr>
//                         <th className="border border-gray-400 p-2">Ser. No</th>
//                         <th className="border border-gray-400 p-2">Name of Product</th>
//                         <th className="border border-gray-400 p-2">Price</th>
//                         <th className="border border-gray-400 p-2">Quantity</th>
//                         <th className="border border-gray-400 p-2">Action</th>
//                     </tr>
//                 </thead>

//                 <tbody>
//                     {products.map((product, index) => (
//                         <tr key={product.id || index}>
//                             <td className="border border-gray-400 p-2">{index + 1}</td>
//                             <td className="border border-gray-400 p-2">{product.name}</td>
//                             <td className="border border-gray-400 p-2">{product.price}</td>
//                             <td className="border border-gray-400 p-2">{product.quantity}</td>
//                             <td className="border border-gray-400 p-2">
//                                 <button className="bg-red-500 text-white px-3 py-1 rounded">
//                                     Delete
//                                 </button>
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// };

// export default ProductTable;


const ProductTable = ({ products, onDeleteProduct, onEditProduct }) => {
    return (
        <div>
            <h3>Products: {products.length}</h3>

            <table className="table-auto border-collapse border border-gray-400 w-full">
                <thead>
                    <tr>
                        <th className="border border-gray-400 p-2">Ser. No</th>
                        <th className="border border-gray-400 p-2">Name of Product</th>
                        <th className="border border-gray-400 p-2">Price</th>
                        <th className="border border-gray-400 p-2">Quantity</th>
                        <th className="border border-gray-400 p-2">Action</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((product, index) => (
                        <tr key={product.id}>
                            <td className="border border-gray-400 p-2">
                                {index + 1}
                            </td>

                            <td className="border border-gray-400 p-2">
                                {product.name}
                            </td>

                            <td className="border border-gray-400 p-2">
                                {product.price}
                            </td>

                            <td className="border border-gray-400 p-2">
                                {product.quantity}
                            </td>

                            <td className="border border-gray-400 p-2">
                                <button
                                    onClick={() => onEditProduct(product)}
                                    className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => onDeleteProduct(product.id)}
                                    className="bg-red-500 text-white px-3 py-1 rounded"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ProductTable;
