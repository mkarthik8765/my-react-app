import ProductCard from "./components/ProductCard";
import products from "./components/product";

function App() {
  return (
    <div>
      <h1>Product List</h1>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
        />
      ))}
    </div>
  );
}

export default App;