import React, { useState ,useEffect} from "react";

const AddProductModal = ({ onClose,product }) => {
   const Edit = Boolean(product);
  const [form, setForm] = useState({
    name: "",
    category: "",
    mrp: "",
    distributorRate: "",
    retailerPrice: "",
    uomUnit: "",
    uom: "",
    crt: "",
    image: null,
  });
  
  useEffect(() => {
  if (product) {
    setForm({
      name: product.name?? "" ,
      category: product.category ?? "",
      mrp: product.mrp ?? "",
      distributorRate: product.distributorRate ?? "",
      retailerPrice: product.retailerPrice ?? "" ,
      uomUnit: product.uomUnit?? "",
      uom: product.uom ?? "",
      crt: product.crt ?? "",
      image: null,
    });
  }
}, [product]);


  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: files ? files[0] : value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
        const formData = new FormData();

        Object.entries(form).forEach(([key, value]) => {
          formData.append(key, value);
        });
        const url = Edit
              ? `${import.meta.env.VITE_LOCAL_URL}/api/updateproduct/${product.id}`
              : `${import.meta.env.VITE_LOCAL_URL}/api/createproduct`;

            const method = Edit ? "PUT" : "POST";

        const response = await fetch(url,
              {
                method: method,
                body: formData, 
              }
            );
        const data=await response.json();
        if(!response.ok){
          throw new Error(data.message || "Failed to create product");
        }
      }
      catch(err){
        console.log(err)
      }
      onClose();
  };

  return (
    <div style={{position: "fixed",top: 0,left: 0,width: "100vw",height: "100vh",background: "rgba(0,0,0,0.4)",display: "flex",alignItems: "center",justifyContent: "center",}}>
        <div style={{background: "#fff",padding: "20px",borderRadius: "8px",width: "400px",}}>
        <h2>{Edit ? "Update Product" : "Create Product" }</h2>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "10px"}}>
        <div style={{ display: "flex", gap:"30px" ,flexDirection: "row"}}>
          <input style={{padding: "8px", border: "1px solid #ccc", borderRadius: "4px"}}  name="name" placeholder="Product Name" value={form.name} onChange={handleChange} required />
          <input style={{padding: "8px", border: "1px solid #ccc", borderRadius: "4px"}}  name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
          </div>

        <div style={{ display: "flex", gap:"30px" ,flexDirection: "row" }}>
          <input  style={{padding: "8px", border: "1px solid #ccc", borderRadius: "4px"}} name="mrp"  placeholder="MRP" value={form.mrp} onChange={handleChange} />
          <input  style={{padding: "8px", border: "1px solid #ccc", borderRadius: "4px"}} name="distributorRate" value={form.distributorRate} placeholder="Distributor Rate" onChange={handleChange} />
            </div>

          <div style={{ display: "flex", gap:"30px" ,flexDirection: "row" }}>
          <input   style={{padding: "8px", border: "1px solid #ccc", borderRadius: "4px"}} name="retailerPrice" value={form.retailerPrice}  placeholder="Retailer Price" onChange={handleChange} />
          <input   style={{padding: "8px", border: "1px solid #ccc", borderRadius: "4px"}} name="uomUnit" value={form.uomUnit} placeholder="UOM Unit" onChange={handleChange} />
          </div>

        <div style={{ display: "flex", gap:"30px" ,flexDirection: "row" }}>
          <input  style={{padding: "8px", border: "1px solid #ccc", borderRadius: "4px"}} name="uom" placeholder="UOM" value={form.uom} onChange={handleChange} />
          <input  style={{padding: "8px", border: "1px solid #ccc", borderRadius: "4px"}} name="crt" placeholder="CRT" value={form.crt} onChange={handleChange} />
          </div>


          <input  style={{padding: "8px", border: "1px solid #ccc", borderRadius: "4px"}} name="image" type="file" onChange={handleChange} />

          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <button type="submit">{Edit ? "Update Product" : "Create Product"} </button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProductModal;

