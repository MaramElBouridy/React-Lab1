import ProductCard from "./components/ProductCard.jsx";
import products from "./products";


function App() {
  return (
     <div className="grid grid-cols-3 gap-4 p-4">
        {products.map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              price={product.price}
              description={product.description}
              image={product.image}
            />
        ))}
     </div>
  );
}

export default App;
