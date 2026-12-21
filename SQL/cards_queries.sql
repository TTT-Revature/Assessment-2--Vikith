-- 2
SELECT DATE_FORMAT(t.txn_time, '%Y-%m') AS month,m.category,
    SUM(t.amount) AS total_spend
FROM card_txns t 
JOIN merchants m ON t.merchant_id = m.merchant_id
WHERE t.status = 'APPROVED' GROUP BY month, m.category
ORDER BY month, m.category;


-- 3
WITH december AS (
    SELECT card_id, SUM(amount) AS spend
    FROM card_txns
    WHERE status = 'APPROVED'
      AND txn_time >= '2026-12-01'
      AND txn_time < '2027-01-01'
    GROUP BY card_id
)
SELECT
    c.card_id,
    c.holder,
    COALESCE(d.spend, 0) AS spend,
    ROUND(COALESCE(d.spend, 0) / c.credit_limit * 100, 1) AS utilisation
FROM cards c
LEFT JOIN december d ON c.card_id = d.card_id
WHERE COALESCE(d.spend, 0) / c.credit_limit * 100 > 30;
