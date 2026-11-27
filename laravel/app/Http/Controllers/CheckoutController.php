<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\Product;
use App\Models\Wilaya;
use Illuminate\Support00\Facades\DB;
use Illuminate\Support\Str;

class CheckoutController extends Controller
{
    /**
     * Store a newly created order directly from the fast checkout form.
     * Cash On Delivery (COD) ONLY - No Cart System.
     */
    public function store(Request $request)
    {
        // Strict Validation for Algerian Logistics
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'full_name'  => 'required|string|max:150',
            'phone'      => ['required', 'string', 'regex:/^(05|06|07)[0-9]{8}$/'], // Algerian Mobile validation
            'wilaya_id'  => 'required|exists:wilayas,id',
            'commune'    => 'required|string|max:150',
            'address'    => 'required|string',
            'notes'      => 'nullable|string|max:1000',
            'quantity'   => 'required|integer|min:1|max:10',
            'color'      => 'nullable|string',
            'size'       => 'nullable|string',
            'material'   => 'nullable|string',
            'shipping'   => 'required|in:home,desk',
        ]);

        $product = Product::findOrFail($validated['product_id']);
        $wilaya = Wilaya::findOrFail($validated['wilaya_id']);

        // Check Stock levels
        if ($product->stock < $validated['quantity']) {
            return back()->withErrors(['quantity' => 'Désolé, le stock est insuffisant pour cette quantité.']);
        }

        // Calculate pricing
        $price = $product->sale_price ?? $product->regular_price;
        $subtotal = $price * $validated['quantity'];
        
        // Dynamic shipping based on Wilaya and Delivery type
        $shippingCost = ($validated['shipping'] === 'home') 
            ? $wilaya->shipping_home 
            : $wilaya->shipping_desk;

        $total = $subtotal + $shippingCost;

        // Start Transaction
        DB::beginTransaction();
        try {
            // Generate Elegant Unique Invoice Reference
            $invoiceNo = 'SUKNA-' . date('Y') . '-' . strtoupper(Str::random(5));

            $order = new Order();
            $order->invoice_no = $invoiceNo;
            $order->full_name = $validated['full_name'];
            $order->phone = $validated['phone'];
            $order->wilaya_id = $validated['wilaya_id'];
            $order->commune = $validated['commune'];
            $order->address = $validated['address'];
            $order->notes = $validated['notes'];
            $order->product_id = $product->id;
            $order->quantity = $validated['quantity'];
            $order->variant_color = $validated['color'];
            $order->variant_size = $validated['size'];
            $order->variant_material = $validated['material'];
            $order->shipping_type = $validated['shipping'];
            $order->shipping_cost = $shippingCost;
            $order->subtotal = $subtotal;
            $order->total = $total;
            $order->status = 'pending';
            $order->save();

            // Deduct stock
            $product->decrement('stock', $validated['quantity']);

            DB::commit();

            // Redirect to Success Page with Invoice details
            return redirect()->route('checkout.success', ['invoice' => $order->invoice_no])
                             ->with('success_order', $order);

        } catch (\Exception $e) {
            DB::rollBack();
            return back()->withErrors(['error' => 'Une erreur est survenue lors de l\'enregistrement. Réessayez.']);
        }
    }
}
