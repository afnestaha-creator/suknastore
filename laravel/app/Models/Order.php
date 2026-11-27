<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'invoice_no',
        'full_name',
        'phone',
        'wilaya_id',
        'commune',
        'address',
        'notes',
        'product_id',
        'quantity',
        'variant_color',
        'variant_size',
        'variant_material',
        'shipping_type',
        'shipping_cost',
        'subtotal',
        'total',
        'status'
    ];

    /**
     * Relationship with the product being ordered.
     */
    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    /**
     * Relationship with the Algerian Wilaya logistics table.
     */
    public function wilaya()
    {
        return $this->belongsTo(Wilaya::class);
    }

    /**
     * Scope query to find pending orders.
     */
    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }

    /**
     * Scope query to find delivered orders.
     */
    public function scopeDelivered($query)
    {
        return $query->where('status', 'delivered');
    }

    /**
     * Helper to retrieve formatted price in Algerian Dinars (e.g. 219,000 DA)
     */
    public function getFormattedTotalAttribute()
    {
        return number_format($this->total, 2, ',', ' ') . ' DA';
    }
}
