<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Order;
use App\Models\Product;
use App\Jobs\LowStockJob;
use Illuminate\Http\Request;

class CartController extends Controller
{
    public function index(Request $request)
    {
        $cart = $request->session()->get('cart', []);
        $cartItems = [];
        $total = 0;

        foreach ($cart as $productId => $quantity) {
            $product = Product::find($productId);
            if ($product) {
                $subtotal = $product->price * $quantity;
                $cartItems[] = ['product' => $product, 'quantity' => $quantity, 'subtotal' => $subtotal];
                $total += $subtotal;
            }
        }

        return Inertia::render('Cart', ['cartItems' => $cartItems, 'total' => $total]);
    }

    public function add(Request $request, Product $product)
    {
        $cart = $request->session()->get('cart', []);
        $quantity = $request->input('quantity', 1);

        if (isset($cart[$product->id])) {
            $cart[$product->id] += $quantity;
        } else {
            $cart[$product->id] = $quantity;
        }

        if ($cart[$product->id] > $product->stock_quantity) {
            return redirect()->back()->with('error', 'Not enough stock');
        }

        $request->session()->put('cart', $cart);

        return redirect()->route('cart.index');
    }

    public function update(Request $request, Product $product)
    {
        $cart = $request->session()->get('cart', []);
        $quantity = $request->input('quantity');

        if ($quantity > 0 && $quantity <= $product->stock_quantity) {
            $cart[$product->id] = $quantity;
        } else {
            unset($cart[$product->id]);
        }

        $request->session()->put('cart', $cart);

        return redirect()->route('cart.index');
    }

    public function remove(Request $request, Product $product)
    {
        $cart = $request->session()->get('cart', []);
        unset($cart[$product->id]);
        $request->session()->put('cart', $cart);

        return redirect()->route('cart.index');
    }

    public function checkout(Request $request)
    {
        $cart = $request->session()->get('cart', []);
        foreach ($cart as $productId => $quantity) {
            $product = Product::find($productId);
            if ($product && $product->stock_quantity >= $quantity) {
                $product->stock_quantity -= $quantity;
                $product->save();

                Order::create([
                    'product_id' => $productId,
                    'quantity' => $quantity,
                    'total_price' => $product->price * $quantity,
                ]);

                if ($product->stock_quantity < 5) {
                    LowStockJob::dispatch($product);
                }
            }
        }

        $request->session()->forget('cart');

        return redirect()->route('products.index')->with('success', 'Checkout successful!');
    }
}