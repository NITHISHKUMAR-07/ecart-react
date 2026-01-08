function ProductList({ cart, setCart }) {
  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 3000 }
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
      <h2>Products</h2>

      {products.map((p) => (
        <div key={p.id} className="product">
          <span>
            {p.name} - ₹{p.price}
          </span>

          <button onClick={() => addToCart(p)}>
            Add
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
