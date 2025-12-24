import React from 'react'
import { useEffect, useState } from 'react'
import AddProduct from './AddProduct'

const ProductDashboard = () => {
    const [products, setProducts] = useState([])    
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showModelPopup, setShowModelPopup] = useState(false);
    const [selectedProduct,setSelectedProduct]=useState(null);
    const [category,setcatogery]=useState("all");

    const categories = Array.from(
    new Set(products.map((p) => p.category))
    );

    useEffect(()=>{
        try{
            const fetchProducts=async()=>{
                const res = await fetch(
                    `${import.meta.env.VITE_LOCAL_URL}/api/products?page=${page}&limit=${limit}`    
                    );

                    if (!res.ok) {
                    throw new Error("Failed to fetch products");
                    }

                    const data = await res.json();
                    setProducts(data.data);
                    setTotal(data.total);
            }
            fetchProducts()
        }
        catch(err){
            setError(err.message)
        }finally{
            setLoading(false)
        }
    
    },[page, limit])

    const handledelete=async(product_id)=>{
    setProducts(products.filter((product)=>product.id !== product_id));
        }
    const filteredProducts =
        category === "all"
            ? products
            : products.filter(
                (p) => p.category === category
            );

        
    
    const totalPages = Math.ceil(total / limit);
    if (loading) {
    return <h2>Loading...</h2>;
  }
  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return <>
    <div style={{display: "flex", justifyContent: "space-between",gap:"250px",alignItems: "center",padding: "12px 50px",backgroundColor: "#ffffff",borderBottom: "1px solid #e5e7eb",marginBottom: "20px"}}>
        <h1 style={{margin: 0,fontSize: "26px",fontWeight: "600",color: "#111827"}}>Products</h1>
        <div style={{display: "flex", justifyContent: "space-between",gap:"10px"}}>
        <select style={{marginRight:"20px"}} value={category} onChange={(e) => setcatogery(e.target.value)}>
        <option value="all">All Categories</option>

        {categories.map((cat) => (
        <option key={cat} value={cat}>
            {cat}
        </option>
        ))}
        </select>
        <button style={{height: "40px",width: "180px",backgroundColor: "#2563eb",color: "#ffffff",borderRadius: "6px",fontSize: "15px",fontWeight: "500",border: "none",cursor: "pointer"}} onClick={() => setShowModelPopup(true)}>Add Product</button>
        </div>
    </div>

    <div>
        { <>
        <table style={{width:"100%", margin:"auto", marginTop:"20px", textAlign:"center", borderCollapse:"collapse",padding:"200px", backgroundColor:"#f2f2f2"}}>
            <thead style={{background:"rgba(147, 147, 147, 1)",borderBottom: "1px solid #e5e7eb"}}>
                <tr style={{ borderBottom: "25px solid transparent" }}>
                    <th>Name</th>
                    <th>Category</th>
                    <th>MRP</th>
                    <th>Retailer Price</th>
                    <th>Distributor Rate</th>
                    <th>UOM</th>
                    <th>CRT</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {filteredProducts.map((product) => (
                    <tr key={product.id}>
                        <td>{product.name}</td>
                        <td>{product.category}</td>
                        <td>{product.mrp}</td>
                        <td>{product.retailerPrice}</td>
                        <td>{product.distributorRate}</td>
                        <td>{product.uom} {product.uomUnit}</td>
                        <td>{product.crt}</td>
                        <td>
                            <button style={{marginRight:"10px",color:"blue",fontSize:"14px"}} onClick={()=> {setSelectedProduct(product); setShowModelPopup(true);}}>Edit</button>
                            <button style={{color:"red",fontSize:"14px"}} onClick={()=>handledelete(product.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>

        {showModelPopup && (
            <AddProduct onClose={() => {setShowModelPopup(false),setSelectedProduct(null);}} product={selectedProduct} />
        )}
        <div style={{display: "flex", justifyContent: "center", alignItems: "center", gap: "20px", marginTop: "20px"}}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Prev
        </button>

        <span>{page} / {totalPages}</span>

        <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
        Next
        </button>
        </div>
        </>}
    </div>
  </>
}

export default ProductDashboard
