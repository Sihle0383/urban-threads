import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import type { Product } from "../types";

type ShopProps = {
  addToCart: (product: Product) => void;
  darkMode: boolean; // <-- NOW COMES FROM APP.JSX
}

export default function Shop({ addToCart, darkMode }: ShopProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", "Hoodies", "T-shirts", "Sneakers", "Accessories", "Footwear"];

  useEffect(() => {
    const fetchProducts = async () => {
      const querySnapshot = await getDocs(collection(db, "products"));
      const productsList: Product[] = [];
      querySnapshot.forEach((doc) => {
        productsList.push({ id: doc.id, ...doc.data() } as Product);
      });
      setProducts(productsList);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || p.category?.toLowerCase() === category.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  if (loading) return <div className={`shop-container ${darkMode ? 'dark' : ''}`}><h1>Loading products...</h1></div>

  return (
    <div className={`shop-container ${darkMode ? 'dark-theme' : ''}`}>
      <h1 className="shop-title" style={{color: darkMode ? 'white' : 'black'}}>Shop</h1>

      <input
        type="text"
        placeholder="Search Hoodies, Sneakers..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width:'100%', 
          padding:'12px 16px', 
          borderRadius:'10px', 
          border: darkMode ? '1px solid #333' : '1px solid #ddd',
          background: darkMode ? '#1e1e1e' : 'white',
          color: darkMode ? 'white' : 'black',
          marginBottom:'15px',
          outline:'none',
        }}
      />

      <div style={{display:'flex', gap:'10px', marginBottom:'25px', overflowX:'auto', paddingBottom:'5px'}}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              padding:'8px 16px',
              borderRadius:'20px',
              border:'1px solid #ddd',
              background: category === cat ? 'black' : (darkMode ? '#333' : 'white'),
              color: category === cat ? 'white' : (darkMode ? 'white' : 'black'),
              cursor:'pointer',
              whiteSpace:'nowrap',
              fontWeight: category === cat ? 'bold' : 'normal'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <p style={{marginBottom:'10px', color:'gray'}}>{filteredProducts.length} products found</p>

      <div className="product-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card" style={{background: darkMode ? '#1e1e1e' : 'white', borderColor: darkMode ? '#333' : '#eee'}}>
            <img src={product.imageURL} alt={product.name}/>
            <h2 style={{color: darkMode ? 'white' : 'black'}}>{product.name}</h2>
            <p style={{fontSize: '12px', color: 'gray', textTransform: 'uppercase'}}>{product.category}</p>
            <p className="price" style={{color: darkMode ? 'white' : 'black'}}>R{product.price.toFixed(2)}</p>
            <button onClick={() => addToCart(product)} className="add-btn" style={{cursor:'pointer'}}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p style={{textAlign:'center', marginTop:'30px', color:'gray'}}>No products found for "{search}" in {category}</p>
      )}
    </div>
  )
}