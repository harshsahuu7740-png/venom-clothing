import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Admin() {
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)

  async function addProduct() {
    const formData = new FormData()
    formData.append("name", name)
    formData.append("price", Number(price))
    formData.append("description", "Venom store product")
    formData.append("category", "streetwear")
    formData.append("sizes", JSON.stringify(["S","M","L","XL"]))
    if (file) {
      formData.append("image", file)
    }
    try {
      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        body: formData
      })
      const data = await res.json()
      if (!res.ok) {
        alert("Error adding product")
        console.error(data)
        return
      }
      alert("Product Added Successfully")
      setName("")
      setPrice("")
      setFile(null)
      setPreview(null)
    } catch (err) {
      console.error(err)
      alert("Server error while adding product")
    }
  }

  return (
    <div style={{ padding: "40px" }}>

      <h1>Admin Dashboard</h1>

      <div style={{ marginTop: "20px" }}>

        <input
          placeholder="Product Name"
          value={name}
          onChange={e => setName(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />

        <input
          placeholder="Price"
          value={price}
          onChange={e => setPrice(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />

        <input
          type="file"
          accept="image/*"
          onChange={e => {
            const selected = e.target.files[0]
            setFile(selected)
            if (selected) {
              setPreview(URL.createObjectURL(selected))
            }
          }}
          style={{ marginRight: "10px" }}
        />

        {preview && (
          <div style={{ marginTop: "20px" }}>
            <img
              src={preview}
              style={{ width: "150px", borderRadius: "8px", border: "1px solid #333" }}
            />
          </div>
        )}

        <button
          onClick={addProduct}
          style={{ padding: "8px 16px" }}
        >
          Add Product
        </button>

      </div>

    </div>
  )
}

export default Admin
