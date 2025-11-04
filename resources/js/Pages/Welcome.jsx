import { Link } from '@inertiajs/react';
import { CSSTransition } from 'react-transition-group';
import { useRef } from 'react';

export default function Welcome() {
  const nodeRef = useRef(null);
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-8">
      <CSSTransition
        in={true}
        appear={true}
        timeout={500}
        nodeRef={nodeRef}
        classNames={{
          appear: 'opacity-0 transform scale-95',
          appearActive: 'opacity-100 transform scale-100 transition-opacity transition-transform duration-500 ease-in-out',
        }}
      >
        <div className="bg-white rounded-xl shadow-lg p-12 text-center max-w-4xl w-full h-screen max-h-96 flex flex-col justify-center items-center transform transition-all duration-300 hover:shadow-xl">
          <h1 className="text-4xl font-extrabold text-gray-800 mb-4 drop-shadow-md">Welcome to E-commerce Cart</h1>
          <p className="text-lg text-gray-600 mb-8">Start shopping today!</p>
          <Link
            href="/products"
            className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-all duration-300 shadow-md"
          >
            Browse Products
          </Link>
        </div>
      </CSSTransition>
    </div>
  );
}