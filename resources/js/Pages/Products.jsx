import { Link, router } from '@inertiajs/react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { useState, useTransition } from 'react';

export default function Products({ products }) {
  const [isPending, startTransition] = useTransition();
  const [optimisticProducts, setOptimisticProducts] = useState(products);

  const handleAddToCart = (e, productId) => {
    e.preventDefault();
    
    const quantity = e.target.quantity.value;
    startTransition(() => {
      setOptimisticProducts(prev =>
        prev.map(p => p.id === productId ? { ...p, stock_quantity: p.stock_quantity - quantity } : p)
      );
    });
    
    router.post(`/cart/add/${productId}`, { quantity }, {
      preserveScroll: true,
      onSuccess: () => console.log('Added to cart!'),
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 drop-shadow-md">Our Products</h1>
        <p className="text-lg text-gray-600">Browse and add to your cart</p>
      </header>
      <TransitionGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {optimisticProducts.map(product => (
          <CSSTransition key={product.id} timeout={300} classNames="fade">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <div className="p-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">{product.name}</h2>
                <p className="text-xl text-green-600 mb-4">${product.price.toFixed(2)}</p>
                <p className="text-sm text-gray-500 mb-4">Stock: {product.stock_quantity}</p>
                <form
                  method="post"
                  className="flex items-center"
                  onSubmit={(e) => handleAddToCart(e, product.id)}
                >
                  <input
                    type="number"
                    name="quantity"
                    defaultValue="1"
                    min="1"
                    className="w-16 border border-gray-300 rounded-l-md px-2 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700 transition-colors duration-200"
                  >
                    Add to Cart
                  </button>
                </form>
              </div>
            </div>
          </CSSTransition>
        ))}
      </TransitionGroup>
      <Link
        href="/cart"
        className="mt-8 block mx-auto w-fit bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 transition-all duration-300 shadow-md"
      >
        View Cart
      </Link>
      {isPending && <div className="mt-4 text-center text-gray-500">Updating...</div>}
    </div>
  );
}