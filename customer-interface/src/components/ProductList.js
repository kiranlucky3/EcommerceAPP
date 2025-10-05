import React, { useEffect, useState } from 'react';

function ProductList() {
  const [groupedProducts, setGroupedProducts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://13.233.61.49:3000/products/all')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch products');
        }
        return res.json();
      })
      .then((data) => {
        setGroupedProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      {Object.keys(groupedProducts).map((group) => (
        <div key={group} className="product-group">
          <h2>{group}</h2>
          <ul>
            {groupedProducts[group].map((product) => (
              <li key={product.id}>
                <strong>{product.name}</strong> - ${Number(product.price).toFixed(2)}<br />
                {product.description}<br />
                Recommended: {product.recommended_flag ? 'Yes' : 'No'}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default ProductList;