-- Insert users with varied subscription and channel preferences
INSERT INTO users (id, name, email, phone) VALUES 
('550e8400-e29b-41d4-a716-446655440001', 'John Doe', 'john.doe@example.com', '+1234567890'),
('550e8400-e29b-41d4-a716-446655440002', 'Jane Smith', 'jane.smith@example.com', '+1234567891'),
('550e8400-e29b-41d4-a716-446655440003', 'Bob Johnson', 'bob.johnson@example.com', '+1234567892'),
('550e8400-e29b-41d4-a716-446655440004', 'Alice Brown', 'alice.brown@example.com', '+1234567893'),
('550e8400-e29b-41d4-a716-446655440005', 'Charlie Wilson', 'charlie.wilson@example.com', '+1234567894'),
('550e8400-e29b-41d4-a716-446655440006', 'Diana Martinez', 'diana.martinez@example.com', '+1234567895'),
('550e8400-e29b-41d4-a716-446655440007', 'Frank Miller', 'frank.miller@example.com', '+1234567896'),
('550e8400-e29b-41d4-a716-446655440008', 'Grace Taylor', 'grace.taylor@example.com', '+1234567897');

-- User subscriptions (categories)
-- John Doe: SPORTS, FINANCE
INSERT INTO user_categories (user_id, category_id) VALUES 
('550e8400-e29b-41d4-a716-446655440001', 1),
('550e8400-e29b-41d4-a716-446655440001', 2);

-- Jane Smith: MOVIES, FINANCE  
INSERT INTO user_categories (user_id, category_id) VALUES 
('550e8400-e29b-41d4-a716-446655440002', 2),
('550e8400-e29b-41d4-a716-446655440002', 3);

-- Bob Johnson: SPORTS only
INSERT INTO user_categories (user_id, category_id) VALUES 
('550e8400-e29b-41d4-a716-446655440003', 1);

-- Alice Brown: All categories
INSERT INTO user_categories (user_id, category_id) VALUES 
('550e8400-e29b-41d4-a716-446655440004', 1),
('550e8400-e29b-41d4-a716-446655440004', 2),
('550e8400-e29b-41d4-a716-446655440004', 3);

-- Charlie Wilson: FINANCE, MOVIES
INSERT INTO user_categories (user_id, category_id) VALUES 
('550e8400-e29b-41d4-a716-446655440005', 2),
('550e8400-e29b-41d4-a716-446655440005', 3);

-- Diana Martinez: SPORTS, MOVIES
INSERT INTO user_categories (user_id, category_id) VALUES 
('550e8400-e29b-41d4-a716-446655440006', 1),
('550e8400-e29b-41d4-a716-446655440006', 3);

-- Frank Miller: FINANCE only
INSERT INTO user_categories (user_id, category_id) VALUES 
('550e8400-e29b-41d4-a716-446655440007', 2);

-- Grace Taylor: MOVIES only
INSERT INTO user_categories (user_id, category_id) VALUES 
('550e8400-e29b-41d4-a716-446655440008', 3);

-- User channel preferences
-- John Doe: SMS, EMAIL
INSERT INTO user_channels (user_id, channel_id) VALUES 
('550e8400-e29b-41d4-a716-446655440001', 1),
('550e8400-e29b-41d4-a716-446655440001', 2);

-- Jane Smith: EMAIL, PUSH
INSERT INTO user_channels (user_id, channel_id) VALUES 
('550e8400-e29b-41d4-a716-446655440002', 2),
('550e8400-e29b-41d4-a716-446655440002', 3);

-- Bob Johnson: SMS only
INSERT INTO user_channels (user_id, channel_id) VALUES 
('550e8400-e29b-41d4-a716-446655440003', 1);

-- Alice Brown: All channels
INSERT INTO user_channels (user_id, channel_id) VALUES 
('550e8400-e29b-41d4-a716-446655440004', 1),
('550e8400-e29b-41d4-a716-446655440004', 2),
('550e8400-e29b-41d4-a716-446655440004', 3);

-- Charlie Wilson: PUSH only
INSERT INTO user_channels (user_id, channel_id) VALUES 
('550e8400-e29b-41d4-a716-446655440005', 3);

-- Diana Martinez: SMS, PUSH
INSERT INTO user_channels (user_id, channel_id) VALUES 
('550e8400-e29b-41d4-a716-446655440006', 1),
('550e8400-e29b-41d4-a716-446655440006', 3);

-- Frank Miller: EMAIL, PUSH
INSERT INTO user_channels (user_id, channel_id) VALUES 
('550e8400-e29b-41d4-a716-446655440007', 2),
('550e8400-e29b-41d4-a716-446655440007', 3);

-- Grace Taylor: All channels
INSERT INTO user_channels (user_id, channel_id) VALUES 
('550e8400-e29b-41d4-a716-446655440008', 1),
('550e8400-e29b-41d4-a716-446655440008', 2),
('550e8400-e29b-41d4-a716-446655440008', 3);