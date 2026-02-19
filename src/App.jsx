import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        const filteredProducts = data.products.filter(
          (prod) => prod.price >= 10
        );
        setProducts(filteredProducts);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <h2>Products List (Price ≥ 10)</h2>

      {/* ⭐ IMPORTANT WRAPPER */}
      <div className="table-wrapper">
        <table className="products-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Price (₹)</th>
              <th>Rating</th>
              <th>Return Policy</th>
              <th>Shipping Info</th>
              <th>Thumbnail</th>
            </tr>
          </thead>

          <tbody>
            {products.map((prod) => (
              <tr key={prod.id}>
                <td>{prod.id}</td>
                <td>{prod.title}</td>
                <td>₹ {prod.price}</td>
                <td>{prod.rating}</td>

                <td>{prod.returnPolicy || "7 Days Return Available"}</td>
                <td>{prod.shippingInformation || "Free Shipping"}</td>

                <td>
                  <a
                    href={prod.thumbnail}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={prod.thumbnail}
                      alt={prod.title}
                      style={{ cursor: "pointer" }}
                    />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default App;
