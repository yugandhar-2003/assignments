-- Insert sample products
INSERT INTO products (name, category, short_desc, long_desc, price, image_url) VALUES
(
    'Premium Wireless Headphones',
    'Electronics',
    'High-quality noise-canceling wireless headphones with 30-hour battery life.',
    'Experience studio-quality sound with our Premium Wireless Headphones. Featuring advanced active noise cancellation, supreme comfort with memory foam ear cushions, and an impressive 30-hour battery life. Perfect for music lovers, travelers, and professionals who demand the best audio experience.',
    299.99,
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'
),
(
    'Smart Fitness Watch',
    'Wearables',
    'Advanced fitness tracking with heart rate monitor and GPS.',
    'Take control of your health with our Smart Fitness Watch. Features include continuous heart rate monitoring, built-in GPS for accurate tracking, sleep analysis, 50+ workout modes, and smartphone notifications. Water-resistant up to 50 meters, making it perfect for swimmers and athletes.',
    199.99,
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80'
),
(
    'Ergonomic Office Chair',
    'Furniture',
    'Premium ergonomic chair with lumbar support and adjustable features.',
    'Transform your workspace with our Ergonomic Office Chair. Designed by experts to provide maximum comfort during long working hours. Features include adjustable lumbar support, breathable mesh back, height-adjustable armrests, and a synchronized tilt mechanism. Built to last with a 5-year warranty.',
    449.99,
    'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&q=80'
),
(
    'Professional Camera Lens',
    'Photography',
    '85mm f/1.8 prime lens for stunning portrait photography.',
    'Capture breathtaking portraits with our Professional 85mm f/1.8 lens. This premium lens delivers exceptional sharpness, beautiful bokeh, and outstanding low-light performance. Features fast and silent autofocus, weather-sealed construction, and advanced optical design with aspherical elements.',
    699.99,
    'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80'
),
(
    'Mechanical Gaming Keyboard',
    'Electronics',
    'RGB backlit mechanical keyboard with customizable switches.',
    'Elevate your gaming experience with our Mechanical Gaming Keyboard. Features premium mechanical switches for precise actuation, per-key RGB lighting with millions of colors, programmable macro keys, and aircraft-grade aluminum frame. Compatible with Windows and macOS.',
    159.99,
    'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80'
),
(
    'Stainless Steel Water Bottle',
    'Lifestyle',
    'Insulated 32oz water bottle keeps drinks cold for 24 hours.',
    'Stay hydrated in style with our premium Stainless Steel Water Bottle. Double-wall vacuum insulation keeps your drinks cold for 24 hours or hot for 12 hours. Made from high-grade 18/8 stainless steel, BPA-free, leak-proof lid, and fits most cup holders. Available in 8 stylish colors.',
    34.99,
    'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80'
),
(
    'Yoga Mat Pro',
    'Fitness',
    'Extra-thick non-slip yoga mat with carrying strap.',
    'Practice with confidence on our Yoga Mat Pro. This 6mm thick mat provides superior cushioning and support for all yoga styles. Features a non-slip textured surface, eco-friendly TPE material, and comes with a free carrying strap. Easy to clean and maintains grip even during hot yoga sessions.',
    49.99,
    'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80'
),
(
    'Portable Bluetooth Speaker',
    'Electronics',
    'Waterproof speaker with 360-degree sound and 20-hour battery.',
    'Take your music anywhere with our Portable Bluetooth Speaker. Delivers powerful 360-degree sound with deep bass, IPX7 waterproof rating for pool and beach use, 20-hour battery life, and includes a built-in microphone for hands-free calls. Connects to multiple devices simultaneously.',
    89.99,
    'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80'
),
(
    'Designer Leather Backpack',
    'Fashion',
    'Handcrafted genuine leather backpack with laptop compartment.',
    'Combine style and functionality with our Designer Leather Backpack. Handcrafted from premium full-grain leather that develops a beautiful patina over time. Features a padded laptop compartment (fits up to 15"), multiple organizational pockets, adjustable padded straps, and brass hardware. Perfect for professionals and travelers.',
    249.99,
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80'
),
(
    'Smart Home Hub',
    'Smart Home',
    'Voice-controlled hub compatible with all major smart home devices.',
    'Control your entire smart home with our Smart Home Hub. Compatible with Alexa, Google Assistant, and Siri. Connect and control lights, thermostats, cameras, locks, and more from a single interface. Features touch screen display, voice control, and mobile app support. Easy setup with step-by-step instructions.',
    129.99,
    'https://images.unsplash.com/photo-1558089687-89f3e578c64b?w=800&q=80'
),
(
    'Organic Coffee Beans',
    'Food & Beverage',
    'Single-origin Ethiopian coffee beans, medium roast.',
    'Experience exceptional coffee with our Organic Ethiopian Coffee Beans. Sourced from small family farms, these beans offer notes of blueberry, chocolate, and jasmine. Medium roast brings out the perfect balance of flavor. Fair trade certified, USDA organic, and freshly roasted to order. 1lb bag.',
    18.99,
    'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&q=80'
),
(
    'LED Desk Lamp',
    'Home Office',
    'Adjustable LED lamp with USB charging port and touch control.',
    'Illuminate your workspace with our LED Desk Lamp. Features adjustable brightness levels, color temperature control (warm to cool white), flexible gooseneck design, and built-in USB charging port. Energy-efficient LED technology provides 50,000 hours of light. Touch-sensitive controls and memory function.',
    59.99,
    'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80'
);

-- Display success message
SELECT 'Sample products inserted successfully!' AS status;
SELECT COUNT(*) AS total_products FROM products;