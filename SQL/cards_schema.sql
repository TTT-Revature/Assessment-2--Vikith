CREATE DATABASE card_analytics;
USE card_analytics;

CREATE TABLE cards (
    card_id INT PRIMARY KEY,
    holder VARCHAR(50),
    card_type ENUM('PLATINUM', 'GOLD', 'CLASSIC'),
    credit_limit DECIMAL(12,2)
);

CREATE TABLE merchants (
    merchant_id INT PRIMARY KEY,
    name VARCHAR(100),
    category VARCHAR(50)
);

CREATE TABLE card_txns (
    txn_id INT PRIMARY KEY,
    card_id INT,
    merchant_id INT,
    txn_time DATETIME,
    amount DECIMAL(12,2) CHECK (amount > 0),
    status ENUM('APPROVED', 'DECLINED', 'REVERSED'),

    FOREIGN KEY (card_id) REFERENCES cards(card_id),
    FOREIGN KEY (merchant_id) REFERENCES merchants(merchant_id),

    INDEX idx_card_time (card_id, txn_time)
);






INSERT INTO cards VALUES
(1, 'Asha', 'PLATINUM', 300000),
(2, 'Bharat', 'GOLD', 150000),
(3, 'Charu', 'GOLD', 150000),
(4, 'Dev', 'CLASSIC', 50000);

SELECT * FROM CARDS;


INSERT INTO merchants VALUES
(1, 'FreshMart', 'GROCERY'),
(2, 'FlyHigh', 'TRAVEL'),
(3, 'SpiceRoute', 'DINING'),
(4, 'PowerGrid', 'UTILITIES'),
(5, 'GadgetHub', 'ELECTRONICS');

SELECT * FROM MERCHANTS;


INSERT INTO card_txns VALUES
(1, 1, 1, '2026-10-05 18:20', 3200, 'APPROVED'),
(2, 1, 2, '2026-10-12 09:10', 24500, 'APPROVED'),
(3, 2, 3, '2026-10-15 21:05', 1800, 'APPROVED'),
(4, 2, 5, '2026-10-28 16:40', 48900, 'APPROVED'),
(5, 3, 1, '2026-11-02 11:00', 2750, 'APPROVED'),
(6, 1, 3, '2026-11-08 20:30', 4100, 'APPROVED'),
(7, 4, 5, '2026-11-10 13:15', 52000, 'DECLINED'),
(8, 2, 4, '2026-11-11 10:00', 2300, 'APPROVED'),
(9, 1, 2, '2026-11-20 07:45', 31800, 'APPROVED'),
(10, 3, 5, '2026-11-25 19:10', 15600, 'REVERSED'),
(11, 2, 3, '2026-12-03 22:10', 2600, 'APPROVED'),
(12, 1, 1, '2026-12-05 17:30', 3900, 'APPROVED'),
(13, 3, 2, '2026-12-09 06:55', 18200, 'APPROVED'),
(14, 2, 5, '2026-12-12 15:20', 61000, 'APPROVED'),
(15, 4, 1, '2026-12-14 12:05', 1450, 'APPROVED');

SELECT * FROM card_txns;
