-- ==========================================
-- SUKNA Store - Core Production SQL Script
-- Compatible with MySQL 8.0+ / MariaDB 10.4+
-- ==========================================

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `reviews`;
DROP TABLE IF EXISTS `orders`;
DROP TABLE IF EXISTS `products`;
DROP TABLE IF EXISTS `categories`;
DROP TABLE IF EXISTS `communes`;
DROP TABLE IF EXISTS `wilayas`;
SET FOREIGN_KEY_CHECKS = 1;

-- ------------------------------------------
-- 1. WILAYAS TABLE
-- ------------------------------------------
CREATE TABLE `wilayas` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `code` VARCHAR(3) NOT NULL UNIQUE,
  `name_ar` VARCHAR(100) NOT NULL,
  `name_fr` VARCHAR(100) NOT NULL,
  `shipping_home` DECIMAL(10, 2) NOT NULL DEFAULT 600.00,
  `shipping_desk` DECIMAL(10, 2) NOT NULL DEFAULT 400.00,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert several major Wilayas
INSERT INTO `wilayas` (`id`, `code`, `name_ar`, `name_fr`, `shipping_home`, `shipping_desk`) VALUES
(1, '01', 'أدرار', 'Adrar', 1200.00, 800.00),
(2, '02', 'الشلف', 'Chlef', 600.00, 400.00),
(3, '03', 'الأغواط', 'Laghouat', 700.00, 500.00),
(9, '09', 'البليدة', 'Blida', 400.00, 250.00),
(16, '16', 'الجزائر', 'Algiers', 350.00, 200.00),
(19, '19', 'سطيف', 'Sétif', 550.00, 350.00),
(25, '25', 'قسنطينة', 'Constantine', 550.00, 350.00),
(31, '31', 'وهران', 'Oran', 550.00, 350.00),
(35, '35', 'بومرداس', 'Boumerdès', 400.00, 250.00),
(42, '42', 'تيبازة', 'Tipaza', 400.00, 250.00);

-- ------------------------------------------
-- 2. COMMUNES TABLE
-- ------------------------------------------
CREATE TABLE `communes` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `wilaya_id` INT UNSIGNED NOT NULL,
  `name_ar` VARCHAR(100) NOT NULL,
  `name_fr` VARCHAR(100) NOT NULL,
  FOREIGN KEY (`wilaya_id`) REFERENCES `wilayas` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `communes` (`wilaya_id`, `name_ar`, `name_fr`) VALUES
(16, 'سيدي امحمد', 'Sidi M\'hamed'),
(16, 'باب الوادي', 'Bab El Oued'),
(16, 'الجزائر الوسطى', 'Alger Centre'),
(16, 'حيدرة', 'Hydra'),
(16, 'الشراقة', 'Cheraga'),
(16, 'رويبة', 'Rouiba'),
(31, 'وهران', 'Oran Centre'),
(31, 'بير الجير', 'Bir El Djir'),
(31, 'السانية', 'Es Senia'),
(31, 'أرزيو', 'Arzew'),
(9, 'البليدة', 'Blida'),
(9, 'بوفاريك', 'Boufarik'),
(9, 'أولاد يعيش', 'Ouled Yaich');

-- ------------------------------------------
-- 3. CATEGORIES TABLE
-- ------------------------------------------
CREATE TABLE `categories` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `slug` VARCHAR(100) NOT NULL UNIQUE,
  `name_ar` VARCHAR(100) NOT NULL,
  `name_fr` VARCHAR(100) NOT NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `categories` (`slug`, `name_ar`, `name_fr`) VALUES
('living-room', 'غرفة المعيشة', 'Salon'),
('bedroom', 'غرفة النوم', 'Chambre à Coucher'),
('dining', 'غرفة الطعام', 'Salle à Manger'),
('office', 'مكتب عمل', 'Bureau'),
('accessories', 'ديكورات وإكسسوارات', 'Décorations');

-- ------------------------------------------
-- 4. PRODUCTS TABLE
-- ------------------------------------------
CREATE TABLE `products` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `sku` VARCHAR(100) NOT NULL UNIQUE,
  `name_ar` VARCHAR(255) NOT NULL,
  `name_fr` VARCHAR(255) NOT NULL,
  `description_ar` TEXT NOT NULL,
  `description_fr` TEXT NOT NULL,
  `category_slug` VARCHAR(100) NOT NULL,
  `regular_price` DECIMAL(12, 2) NOT NULL,
  `sale_price` DECIMAL(12, 2) NULL,
  `stock` INT NOT NULL DEFAULT 0,
  `featured` TINYINT(1) NOT NULL DEFAULT 0,
  `best_seller` TINYINT(1) NOT NULL DEFAULT 0,
  `new_arrival` TINYINT(1) NOT NULL DEFAULT 1,
  `images` TEXT NOT NULL, -- JSON formatted array
  `colors` TEXT NULL,      -- JSON formatted array
  `sizes` TEXT NULL,       -- JSON formatted array
  `materials` TEXT NULL,   -- JSON formatted array
  `weight` DECIMAL(8,2) NOT NULL DEFAULT 0.00,
  `dimensions` VARCHAR(100) NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `products` (`sku`, `name_ar`, `name_fr`, `description_ar`, `description_fr`, `category_slug`, `regular_price`, `sale_price`, `stock`, `featured`, `best_seller`, `new_arrival`, `images`, `colors`, `sizes`, `materials`, `weight`, `dimensions`) VALUES
('SKN-CH-01', 'طقم أريكة فيلفيت ملكي', 'Salon Royal en Velours', 'طقم أريكة فاخر يتسع لـ 7 أشخاص صمم بأرقى الأقمشة المخملية الخضراء والهياكل الخشبية الصلبة لإضفاء لمسة فخامة وأناقة لصالونك الجزائري.', 'Un canapé de luxe 7 places conçu avec le plus beau velours vert émeraude et un cadre en bois massif noble pour apporter élégance et prestige à votre salon.', 'living-room', 245000.00, 219000.00, 12, 1, 1, 0, '[\"https://images.unsplash.com/photo-1555041469-a586c61ea9bc\"]', '[\"Emerald Green\",\"Royal Beige\"]', '[\"Standard 7-Seater\"]', '[\"Macedonian Beech Wood\",\"Premium Royal Velour\"]', 120.00, '320 x 240 x 85 cm');

-- ------------------------------------------
-- 5. ORDERS TABLE (NO CART, DIRECT TO CHECKOUT)
-- ------------------------------------------
CREATE TABLE `orders` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `invoice_no` VARCHAR(50) NOT NULL UNIQUE,
  `full_name` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(30) NOT NULL,
  `wilaya_id` INT UNSIGNED NOT NULL,
  `commune` VARCHAR(150) NOT NULL,
  `address` TEXT NOT NULL,
  `notes` TEXT NULL,
  `product_id` INT UNSIGNED NOT NULL,
  `quantity` INT NOT NULL DEFAULT 1,
  `variant_color` VARCHAR(50) NULL,
  `variant_size` VARCHAR(50) NULL,
  `variant_material` VARCHAR(100) NULL,
  `shipping_type` ENUM('home', 'desk') NOT NULL DEFAULT 'home',
  `shipping_cost` DECIMAL(10, 2) NOT NULL,
  `subtotal` DECIMAL(12, 2) NOT NULL,
  `total` DECIMAL(12, 2) NOT NULL,
  `status` ENUM('pending', 'confirmed', 'preparing', 'shipping', 'delivered', 'cancelled') NOT NULL DEFAULT 'pending',
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`wilaya_id`) REFERENCES `wilayas` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------
-- 6. REVIEWS TABLE
-- ------------------------------------------
CREATE TABLE `reviews` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `product_id` INT UNSIGNED NOT NULL,
  `customer_name` VARCHAR(150) NOT NULL,
  `rating` INT NOT NULL DEFAULT 5,
  `comment_ar` TEXT NOT NULL,
  `comment_fr` TEXT NOT NULL,
  `status` ENUM('pending', 'approved') NOT NULL DEFAULT 'pending',
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
