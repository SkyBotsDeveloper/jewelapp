-- Seed some initial products from The Hidden Gem
INSERT INTO products (name, description, price, original_price, category, image_url, in_stock, featured) VALUES
('Pearl Drop Earrings', 'Elegant pearl drop earrings perfect for any occasion', 180.00, 250.00, 'earrings', '/placeholder.svg?height=300&width=300', true, true),
('Gold Hoop Earrings', 'Classic gold hoop earrings with a modern twist', 150.00, 200.00, 'earrings', '/placeholder.svg?height=300&width=300', true, true),
('Crystal Pendant Necklace', 'Stunning crystal pendant on a delicate gold chain', 280.00, 350.00, 'necklaces', '/placeholder.svg?height=300&width=300', true, true),
('Layered Chain Necklace', 'Beautiful layered chain necklace set', 220.00, 280.00, 'necklaces', '/placeholder.svg?height=300&width=300', true, true),
('Statement Ring Set', 'Set of 3 stackable statement rings', 160.00, 200.00, 'rings', '/placeholder.svg?height=300&width=300', true, false),
('Charm Bracelet', 'Delicate charm bracelet with heart pendants', 140.00, 180.00, 'bracelets', '/placeholder.svg?height=300&width=300', true, false),
('Diamond Stud Earrings', 'Simple yet elegant diamond stud earrings', 200.00, 280.00, 'earrings', '/placeholder.svg?height=300&width=300', true, true),
('Choker Necklace', 'Trendy choker necklace with pendant', 120.00, 150.00, 'necklaces', '/placeholder.svg?height=300&width=300', true, false)
ON CONFLICT DO NOTHING;
