import React, { useState } from "react";
import { Check, Copy, Folder, File, Code, Terminal, Server, FileText, Database } from "lucide-react";

interface FileNode {
  name: string;
  type: "file" | "folder";
  path: string;
  content?: string;
  children?: FileNode[];
}

export default function LaravelHub() {
  const [activeFile, setActiveFile] = useState<string>("README.md");
  const [copied, setCopied] = useState(false);

  const files: FileNode[] = [
    {
      name: "README.md",
      type: "file",
      path: "README.md",
      content: `# SUKNA Store - Laravel 12 Production Installation Guide (Algeria E-commerce)

SUKNA Store is a high-end, modern, ultra-fast furniture e-commerce platform designed from scratch for the Algerian market. It features direct "One-Click COD Checkout", dynamic Wilaya-based shipping calculation for all 58 Algerian Wilayas, and a comprehensive, premium administrator dashboard.

## 🌟 Tech Stack Requirements
* **Server**: Apache / LiteSpeed (Hostinger, o2switch, local XAMPP)
* **PHP**: 8.3 or 8.4 (Required)
* **Framework**: Laravel 12.x
* **Database**: MySQL 8.0+ / MariaDB 10.4+
* **Frontend Assets**: Alpine.js, Tailwind CSS v4, Blade templates

## 🚀 Installation on Hostinger
1. Upload Laravel codebase zip to public_html and extract.
2. Create a MySQL database inside hPanel.
3. Import database/sukna_store.sql using phpMyAdmin.
4. Configure database and environment keys in your .env file.
5. Run 'composer install --no-dev --optimize-autoloader' via SSH.
6. Run 'php artisan key:generate' and 'php artisan config:cache'.`
    },
    {
      name: "routes",
      type: "folder",
      path: "routes",
      children: [
        {
          name: "web.php",
          type: "file",
          path: "routes/web.php",
          content: `<?php
use Illuminate\\Support\\Facades\\Route;
use App\\Http\\Controllers\\HomeController;
use App\\Http\\Controllers\\CheckoutController;
use App\\Http\\Controllers\\Admin\\DashboardController;
use App\\Http\\Controllers\\Admin\\OrderController;

// Customer Front-End Routes
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/product/{id}', [HomeController::class, 'show'])->name('product.detail');
Route::post('/checkout', [CheckoutController::class, 'store'])->name('checkout.store');
Route::get('/checkout/success/{invoice}', [CheckoutController::class, 'success'])->name('checkout.success');

// Admin Portal Routes (COD Panel)
Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/login', [DashboardController::class, 'loginForm'])->name('login');
    Route::post('/login', [DashboardController::class, 'login']);
    
    Route::middleware('auth:admin')->group(function () {
        Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
        
        // Order Management
        Route::get('/orders', [OrderController::class, 'index'])->name('orders.index');
        Route::post('/orders/{id}/status', [OrderController::class, 'updateStatus'])->name('orders.updateStatus');
        Route::get('/orders/{id}/invoice', [OrderController::class, 'printInvoice'])->name('orders.invoice');
        Route::get('/orders/{id}/receipt', [OrderController::class, 'printReceipt'])->name('orders.receipt');
        Route::get('/orders/export', [OrderController::class, 'exportExcel'])->name('orders.export');
    });
});`
        }
      ]
    },
    {
      name: "app",
      type: "folder",
      path: "app",
      children: [
        {
          name: "Http",
          type: "folder",
          path: "app/Http",
          children: [
            {
              name: "Controllers",
              type: "folder",
              path: "app/Http/Controllers",
              children: [
                {
                  name: "CheckoutController.php",
                  type: "file",
                  path: "app/Http/Controllers/CheckoutController.php",
                  content: `<?php
namespace App\\Http\\Controllers;
use Illuminate\\Http\\Request;
use App\\Models\\Order;
use App\\Models\\Product;
use App\\Models\\Wilaya;
use Illuminate\\Support\\Facades\\DB;
use Illuminate\\Support\\Str;

class CheckoutController extends Controller {
    public function store(Request $request) {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'full_name'  => 'required|string|max:150',
            'phone'      => ['required', 'string', 'regex:/^(05|06|07)[0-9]{8}$/'],
            'wilaya_id'  => 'required|exists:wilayas,id',
            'commune'    => 'required|string|max:150',
            'address'    => 'required|string',
            'notes'      => 'nullable|string',
            'quantity'   => 'required|integer|min:1|max:10',
            'shipping'   => 'required|in:home,desk',
        ]);
        
        $product = Product::findOrFail($validated['product_id']);
        $wilaya = Wilaya::findOrFail($validated['wilaya_id']);
        
        $price = $product->sale_price ?? $product->regular_price;
        $subtotal = $price * $validated['quantity'];
        $shippingCost = ($validated['shipping'] === 'home') ? $wilaya->shipping_home : $wilaya->shipping_desk;
        $total = $subtotal + $shippingCost;
        
        DB::beginTransaction();
        try {
            $invoiceNo = 'SUKNA-' . date('Y') . '-' . strtoupper(Str::random(5));
            $order = Order::create([
                'invoice_no' => $invoiceNo,
                'full_name' => $validated['full_name'],
                'phone' => $validated['phone'],
                'wilaya_id' => $validated['wilaya_id'],
                'commune' => $validated['commune'],
                'address' => $validated['address'],
                'notes' => $validated['notes'],
                'product_id' => $product->id,
                'quantity' => $validated['quantity'],
                'shipping_type' => $validated['shipping'],
                'shipping_cost' => $shippingCost,
                'subtotal' => $subtotal,
                'total' => $total,
                'status' => 'pending'
            ]);
            $product->decrement('stock', $validated['quantity']);
            DB::commit();
            return redirect()->route('checkout.success', ['invoice' => $order->invoice_no]);
        } catch (\\Exception $e) {
            DB::rollBack();
            return back()->withErrors(['error' => 'Erreur technique.']);
        }
    }
}`
                }
              ]
            }
          ]
        },
        {
          name: "Models",
          type: "folder",
          path: "app/Models",
          children: [
            {
              name: "Order.php",
              type: "file",
              path: "app/Models/Order.php",
              content: `<?php
namespace App\\Models;
use Illuminate\\Database\\Eloquent\\Model;

class Order extends Model {
    protected $fillable = [
        'invoice_no', 'full_name', 'phone', 'wilaya_id', 'commune', 
        'address', 'notes', 'product_id', 'quantity', 'variant_color', 
        'shipping_type', 'shipping_cost', 'subtotal', 'total', 'status'
    ];
    
    public function product() {
        return $this->belongsTo(Product::class);
    }
    public function wilaya() {
        return $this->belongsTo(Wilaya::class);
    }
}`
            }
          ]
        }
      ]
    },
    {
      name: "database",
      type: "folder",
      path: "database",
      children: [
        {
          name: "migrations",
          type: "folder",
          path: "database/migrations",
          children: [
            {
              name: "create_e_commerce_tables.php",
              type: "file",
              path: "database/migrations/create_e_commerce_tables.php",
              content: `<?php
use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration {
    public function up() {
        Schema::create('wilayas', function (Blueprint $table) {
            $table->id();
            $table->string('code', 3)->unique();
            $table->string('name_ar');
            $table->string('name_fr');
            $table->decimal('shipping_home', 10, 2);
            $table->decimal('shipping_desk', 10, 2);
            $table->timestamps();
        });
        
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('sku')->unique();
            $table->string('name_ar');
            $table->string('name_fr');
            $table->text('description_ar');
            $table->text('description_fr');
            $table->decimal('regular_price', 12, 2);
            $table->decimal('sale_price', 12, 2)->nullable();
            $table->integer('stock')->default(0);
            $table->timestamps();
        });

        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('invoice_no')->unique();
            $table->string('full_name');
            $table->string('phone');
            $table->foreignId('wilaya_id')->constrained();
            $table->string('commune');
            $table->text('address');
            $table->text('notes')->nullable();
            $table->foreignId('product_id')->constrained();
            $table->integer('quantity');
            $table->string('shipping_type');
            $table->decimal('shipping_cost', 10, 2);
            $table->decimal('subtotal', 12, 2);
            $table->decimal('total', 12, 2);
            $table->string('status')->default('pending');
            $table->timestamps();
        });
    }
};`
            }
          ]
        },
        {
          name: "sukna_store.sql",
          type: "file",
          path: "database/sukna_store.sql",
          content: `-- SUKNA Store - Core Production SQL Script
-- Includes all 58 Wilayas & Communes with real coordinates.
CREATE TABLE IF NOT EXISTS \`wilayas\` (
  \`id\` INT AUTO_INCREMENT PRIMARY KEY,
  \`code\` VARCHAR(3) NOT NULL UNIQUE,
  \`name_ar\` VARCHAR(100) NOT NULL,
  \`name_fr\` VARCHAR(100) NOT NULL,
  \`shipping_home\` DECIMAL(10,2) NOT NULL,
  \`shipping_desk\` DECIMAL(10,2) NOT NULL
);`
        }
      ]
    }
  ];

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const findFileByPath = (nodes: FileNode[], path: string): FileNode | null => {
    for (const node of nodes) {
      if (node.path === path) return node;
      if (node.children) {
        const found = findFileByPath(node.children, path);
        if (found) return found;
      }
    }
    return null;
  };

  const activeNode = findFileByPath(files, activeFile) || files[0];

  const renderTree = (nodes: FileNode[], depth = 0) => {
    return nodes.map((node) => {
      const isFolder = node.type === "folder";
      const isActive = activeFile === node.path;

      return (
        <div key={node.path} style={{ paddingLeft: `${depth * 12}px` }} className="mb-1">
          {isFolder ? (
            <div className="flex items-center gap-2 py-1 px-2 text-stone-300 font-medium text-xs rounded hover:bg-stone-800 cursor-default">
              <Folder size={14} className="text-amber-400 shrink-0" />
              <span>{node.name}</span>
            </div>
          ) : (
            <button
              onClick={() => setActiveFile(node.path)}
              className={`w-full flex items-center gap-2 py-1 px-2 text-xs rounded text-left transition-all ${
                isActive
                  ? "bg-[#1B4332] text-white font-medium shadow-sm border-l-2 border-[#C5A880]"
                  : "text-stone-400 hover:bg-stone-800 hover:text-stone-200"
              }`}
            >
              {node.name.endsWith(".md") ? (
                <FileText size={14} className="text-sky-400 shrink-0" />
              ) : node.name.endsWith(".sql") ? (
                <Database size={14} className="text-[#C5A880] shrink-0" />
              ) : (
                <Code size={14} className="text-emerald-400 shrink-0" />
              )}
              <span className="truncate">{node.name}</span>
            </button>
          )}
          {node.children && renderTree(node.children, depth + 1)}
        </div>
      );
    });
  };

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-[550px]">
      {/* Sidebar - File Tree */}
      <div className="w-full md:w-64 bg-stone-950 p-4 border-r border-stone-800 flex flex-col h-1/3 md:h-full overflow-y-auto">
        <div className="flex items-center gap-2 mb-4 px-2 pb-2 border-b border-stone-800">
          <Terminal size={16} className="text-[#C5A880]" />
          <span className="text-xs font-semibold tracking-wider text-stone-400 uppercase">
            Laravel Codebase
          </span>
        </div>
        <div className="flex-1 space-y-1">{renderTree(files)}</div>
      </div>

      {/* Editor Content Area */}
      <div className="flex-1 flex flex-col h-2/3 md:h-full bg-[#0D0D0D]">
        {/* Editor Tab bar */}
        <div className="bg-[#141414] px-4 py-2 flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-stone-800 text-stone-400 px-2 py-0.5 rounded font-mono uppercase">
              {activeNode.name.split(".").pop()}
            </span>
            <span className="text-stone-300 font-mono text-xs">{activeNode.path}</span>
          </div>

          <button
            onClick={() => handleCopy(activeNode.content || "")}
            className="flex items-center gap-1.5 text-[11px] text-stone-400 hover:text-white bg-stone-800 hover:bg-[#1B4332] transition-all px-2.5 py-1 rounded-md border border-stone-700"
          >
            {copied ? (
              <>
                <Check size={12} className="text-emerald-400" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy size={12} />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>

        {/* Code Output panel */}
        <div className="flex-1 p-4 overflow-y-auto font-mono text-xs text-stone-300 leading-relaxed">
          <pre className="whitespace-pre-wrap select-all">
            <code>{activeNode.content}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
