import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";
import { useEffect, useState } from "react";

function Loader() {
  return <h2>Loading...</h2>;
}

function Home() {
  return <h1>Home Page</h1>;
}

function About() {
  return <h1>About Page</h1>;
}

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
        .catch(() => {
    setError("Ошибка загрузки");
    setLoading(false);
  });
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="products-page">
      <h1>Страница товаров</h1>

      <div className="products-grid">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <Link to={`/products/${product.id}`}>
              <img
                src={product.thumbnail}
                alt={product.title}
                className="card-img"
              />
              <h3>{product.title}</h3>
            </Link>
            <p>{product.price}$</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  return (
  <div className="products-page">
    <h1>{product.title}</h1>
    <img
      src={product.thumbnail}
      alt={product.title}
      width="250"
      style={{ borderRadius: "12px" }}
    />
    <p>{product.description}</p>
    <h3>{product.price}$</h3>
    <p>Brand: {product.brand}</p>
    <p>Category: {product.category}</p>
  </div>
);
}

function NotFound() {
  return <h1>404 Not Found</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: "flex", gap: "20px", padding: "20px" }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/products">Products</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;