import { Link, router } from '@inertiajs/react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { useState, useRef, useTransition } from 'react';

export default function Cart({ cartItems, total }) {
  const [isPending, startTransition] = useTransition();
  const [optimisticCartItems, setOptimisticCartItems] = useState(cartItems);
  
  const handleUpdate = (e, productId, newQuantity) => {
    e.preventDefault();

    startTransition(() => {
      setOptimisticCartItems(prev =>
        prev.map(item =>
          item.product.id === productId
          ? { ...item, quantity: newQuantity, subtotal: item.product.price * newQuantity }
          : item
        )
      );
      
      router.post(`/cart/update/${productId}`, {
        quantity: newQuantity,
      });
    });
  };
  
  const handleRemove = (e, productId) => {
    e.preventDefault();

    startTransition(() => {
      setOptimisticCartItems(prev => prev.filter(item => item.product.id !== productId));
    });

    router.delete(`/cart/remove/${productId}`);
  };

  const handleCheckout = (e) => {
    e.preventDefault();

    router.post(`/cart/checkout`);
  };

  const nodeRef = useRef(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 drop-shadow-md">Your Shopping Cart</h1>
        <p className="text-lg text-gray-600">Review and manage your items</p>
      </header>
      <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
        <table className="w-full table-auto">
          <thead className="bg-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-gray-700">Product</th>
              <th className="px-6 py-4 text-left text-gray-700">Quantity</th>
              <th className="px-6 py-4 text-left text-gray-700">Subtotal</th>
              <th className="px-6 py-4 text-left text-gray-700">Actions</th>
            </tr>
          </thead>
          <TransitionGroup component="tbody">
            {optimisticCartItems.map((item, index) => (
              <CSSTransition key={item.product.id} timeout={300} classNames="fade" nodeRef={nodeRef}>
                <tr className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100 transition-colors duration-200`}>
                  <td className="px-6 py-4 text-gray-800">{item.product.name}</td>
                  <td className="px-6 py-4">
                    <form
                      method="post"
                      className="flex items-center"
                      onSubmit={(e) => handleUpdate(e, item.product.id, parseInt(document.querySelector(`#qty-${item.product.id}`).value))}
                    >
                      <input
                        id={`qty-${item.product.id}`}
                        type="number"
                        name="quantity"
                        defaultValue={item.quantity}
                        min="0"
                        className="w-16 border border-gray-300 rounded-l-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      />
                      <button
                        type="submit"
                        className="bg-yellow-500 text-white px-4 py-1 rounded-r-md hover:bg-yellow-600 transition-colors duration-200"
                      >
                        Update
                      </button>
                    </form>
                  </td>
                  <td className="px-6 py-4 text-green-600">${item.subtotal.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <form
                      method="delete"
                      onSubmit={(e) => handleRemove(e, item.product.id)}
                    >
                      <button
                        type="submit"
                        className="bg-red-500 text-white px-4 py-1 rounded-md hover:bg-red-600 transition-colors duration-200"
                      >
                        Remove
                      </button>
                    </form>
                  </td>
                </tr>
              </CSSTransition>
            ))}
          </TransitionGroup>
        </table>
      </div>
      <div className="mt-6 p-6 bg-white rounded-xl shadow-lg max-w-md mx-auto">
        <p className="text-2xl font-bold text-gray-800">Total: ${total.toFixed(2)}</p>
        <form method="post" onSubmit={handleCheckout} className="mt-4">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-all duration-300 shadow-md"
          >
            Checkout
          </button>
        </form>
      </div>
      <Link
        href="/products"
        className="mt-4 block text-center text-blue-600 hover:underline"
      >
        Continue Shopping
      </Link>
      {isPending && <div className="mt-4 text-center text-gray-500">Updating cart...</div>}
    </div>
  );
}