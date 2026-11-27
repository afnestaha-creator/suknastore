# SUKNA Store - Laravel 12 Production Installation Guide (Algeria E-commerce)

SUKNA Store is a high-end, modern, ultra-fast furniture e-commerce platform designed from scratch for the Algerian market. It features direct "One-Click COD Checkout", dynamic Wilaya-based shipping calculation for all 58 Algerian Wilayas, and a comprehensive, premium administrator dashboard.

## 🌟 Tech Stack Requirements
* **Server**: Apache / LiteSpeed (Hostinger, o2switch, local XAMPP)
* **PHP**: `8.3` or `8.4` (Required)
* **Framework**: Laravel `12.x`
* **Database**: MySQL `8.0+` / MariaDB `10.4+`
* **Frontend Assets**: Alpine.js, Tailwind CSS v4, Blade templates

---

## 🚀 Step-by-Step Server Deployment (e.g., Hostinger)

### Step 1: Uploading Files to Hostinger
1. Compress your entire Laravel project folder (excluding `node_modules`, `vendor`, and `.env`) into a `.zip` file.
2. In Hostinger hPanel, go to **Files** > **File Manager**.
3. Navigate to your domain directory (usually `/public_html`).
4. Upload your `.zip` file and extract it directly into `/public_html` or create a directory.
5. Move the contents of the `/public` directory to your web root (`/public_html`) OR update the Apache `.htaccess` to point to `/public`.

### Step 2: Database Setup & Migration
1. Go to **Databases** > **MySQL Databases** inside Hostinger.
2. Create a new database name, database user, and secure password. Note these down.
3. Open **phpMyAdmin** for your new database.
4. Click on the **Import** tab and select `/laravel/database/sukna_store.sql` provided in this package, or migrate via command line if SSH is enabled.
5. Inside the `.env` file of your project, update your database configuration:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=your_db_name
   DB_USERNAME=your_db_username
   DB_PASSWORD=your_db_password
   ```

### Step 3: Configure Environment Variables
Create or update your `.env` file in the root with these performance configurations:
```env
APP_NAME="SUKNA Store"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://yourdomain.com

LOG_CHANNEL=stack
LOG_DEPRECATIONS_CHANNEL=null
LOG_LEVEL=error

# Optimization Settings
CACHE_STORE=database
QUEUE_CONNECTION=sync
SESSION_DRIVER=cookie
```

### Step 4: Run Post-Installation Commands
If you have SSH access to your Hostinger server, run these commands inside your project root to secure the app:
```bash
# Install PHP dependencies
composer install --no-dev --optimize-autoloader

# Generate security key
php artisan key:generate

# Optimize Laravel caching
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

If you **do not** have SSH access, you can run these commands by adding temporary routes in your `/routes/web.php` file:
```php
Route::get('/clear-cache', function() {
    Artisan::call('config:cache');
    Artisan::call('route:cache');
    Artisan::call('view:cache');
    return "Application optimized successfully!";
});
```

---

## 🛠️ Folder & Code Map
* **`/app/Http/Controllers`**: Core backend logic.
  * `HomeController.php`: Landing page loader, filters, categories, search.
  * `CheckoutController.php`: COD validation, order saving, automated total and Wilaya shipping calculations.
  * `Admin/OrderController.php`: Order search, invoice print rendering, delivery receipts, Excel/PDF exporting.
* **`/database/migrations`**: PostgreSQL and MySQL compatible structural definitions.
* **`/database/seeders`**: Includes `WilayaSeeder.php` preloaded with the official Algerian 58 Wilayas and custom logistics prices.
* **`/resources/views`**: Core luxury Blade templates styled with Tailwind CSS & interactive state via Alpine.js.

---

## 🛡️ Key Safety Measures Implemented
1. **CSRF Protection**: All checkout and review forms utilize `@csrf` tokens.
2. **XSS Protection**: Automatic Blade rendering sanitization with `{{ $variable }}`.
3. **SQL Injection Mitigation**: All DB queries use Eloquent ORM or parameterized query binding.
4. **Validation Rules**: Standard Algerian phone validation `regex:/^(05|06|07)[0-9]{8}$/`.
