// import { createContext, useState, useEffect, useContext } from "react";
// import axios from "axios";

// export const ProductContext = createContext();

// export const ProductProvider = ({ children }) => {
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All");

//   // Fetch products from API
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const res = await axios.get("https://dummyjson.com/products?limit=100");
//         // res.data.products me array hai
//         const mappedProducts = res.data.products.map(p => ({
//           ...p,
//           images: p.images && p.images.length ? p.images : [p.thumbnail],
//           isNew: Math.random() < 0.3 // randomly mark some products as new
//         }));
//         setProducts(mappedProducts);
//       } catch (err) {
//         console.error("Fetch products error:", err);
//       }
//     };
//     fetchProducts();
//   }, []);

//   // Filtered products based on search and category
//   const filteredProducts = products.filter(p => {
//     const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
//     const matchesCategory = category === "All" ? true : p.category === category;
//     return matchesSearch && matchesCategory;
//   });

//   // Handle search from Navbar
//   const handleSearch = (text) => setSearch(text);

//   return (
//     <ProductContext.Provider
//       value={{
//         products,
//         setProducts,
//         search,
//         setSearch,
//         category,
//         setCategory,
//         filteredProducts,
//         handleSearch
//       }}
//     >
//       {children}
//     </ProductContext.Provider>
//   );
// };

// export const useProducts = () => useContext(ProductContext);


import { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(""); // ❌ Default: empty string

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/products?limit=100");
        const mappedProducts = res.data.products.map((p) => ({
          ...p,
          images: p.images || [p.thumbnail],
          isNew: Math.random() < 0.3,
        }));
        setProducts(mappedProducts);
      } catch (err) {
        console.error("Fetch products error:", err);
      }
    };
    fetchProducts();
  }, []);

  // Filtered products
  const filteredProducts = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) &&
      (category && category !== "All" ? p.category === category : true)
  );

  // Handle search from Navbar
  const handleSearch = (text) => setSearch(text);

  return (
    <ProductContext.Provider
      value={{
        products,
        setProducts,
        search,
        setSearch,
        category,
        setCategory,
        filteredProducts,
        handleSearch,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);
