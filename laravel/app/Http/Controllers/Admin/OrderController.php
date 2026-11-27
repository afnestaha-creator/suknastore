<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Order;
use Symfony\Component\HttpFoundation\StreamedResponse;

class OrderController extends Controller
{
    /**
     * Display a listing of Algerian orders with advanced search and filters.
     */
    public function index(Request $request)
    {
        $query = Order::with(['wilaya', 'product']);

        // Search by Invoice, Name, or Phone number
        if ($request->filled('search')) {
            $search = $request->get('search');
            $query->where(function($q) use ($search) {
                $q->where('invoice_no', 'like', "%{$search}%")
                  ->orWhere('full_name', 'like', "%{$search}%")
                  ->orWhere('phone', 'like', "%{$search}%");
            });
        }

        // Filter by Algerian Wilaya
        if ($request->filled('wilaya_id')) {
            $query->where('wilaya_id', $request->get('wilaya_id'));
        }

        // Filter by Order status
        if ($request->filled('status')) {
            $query->where('status', $request->get('status'));
        }

        $orders = $query->orderBy('created_at', 'desc')->paginate(15);

        return view('admin.orders.index', compact('orders'));
    }

    /**
     * Update order status and trigger customer alerts.
     */
    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:pending,confirmed,preparing,shipping,delivered,cancelled'
        ]);

        $order = Order::findOrFail($id);
        $oldStatus = $order->status;
        $order->status = $request->get('status');
        $order->save();

        // Admin Activity Log (simulated)
        activity_log("Order {$order->invoice_no} status changed from {$oldStatus} to {$order->status}");

        return redirect()->back()->with('success', "Le statut de la commande {$order->invoice_no} a été mis à jour avec succès.");
    }

    /**
     * Render beautifully styled invoice for professional A4 print.
     */
    public function printInvoice($id)
    {
        $order = Order::with(['wilaya', 'product'])->findOrFail($id);
        return view('admin.orders.invoice', compact('order'));
    }

    /**
     * Render compact delivery receipt (Bordereau d'expédition) for Yalidine/ZR delivery agents.
     */
    public function printReceipt($id)
    {
        $order = Order::with(['wilaya', 'product'])->findOrFail($id);
        return view('admin.orders.receipt', compact('order'));
    }

    /**
     * Export Orders database directly to formatted Excel / CSV file.
     */
    public function exportExcel()
    {
        $orders = Order::with(['wilaya', 'product'])->orderBy('created_at', 'desc')->get();

        $headers = [
            'Cache-Control' => 'must-revalidate, post-check=0, pre-check=0',
            'Content-type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename=sukna_orders_' . date('Y_m_d') . '.csv',
            'Expires' => '0',
            'Pragma' => 'public'
        ];

        $callback = function() use ($orders) {
            $file = fopen('php://output', 'w');
            // Write UTF-8 BOM for Excel Arabic/French characters
            fprintf($file, chr(0xEF).chr(0xBB).chr(0xBF));

            fputcsv($file, [
                'No Facture', 'Client', 'Téléphone', 'Wilaya', 'Commune', 
                'Adresse', 'Produit', 'Qté', 'Total (DA)', 'Statut', 'Date Création'
            ]);

            foreach ($orders as $order) {
                fputcsv($file, [
                    $order->invoice_no,
                    $order->full_name,
                    $order->phone,
                    $order->wilaya->name_fr,
                    $order->commune,
                    $order->address,
                    $order->product->name_fr,
                    $order->quantity,
                    $order->total,
                    ucfirst($order->status),
                    $order->created_at->format('Y-m-d H:i')
                ]);
            }
            fclose($file);
        };

        return new StreamedResponse($callback, 200, $headers);
    }
}
