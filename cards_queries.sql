-- 2
SELECT DATE_FORMAT(t.txn_time, '%Y-%m') AS month,m.category,
    SUM(t.amount) AS total_spend
FROM card_txns t 
JOIN merchants m ON t.merchant_id = m.merchant_id
WHERE t.status = 'APPROVED' GROUP BY month, m.category
ORDER BY month, m.category;

-- 3
WITH monthly AS (
    SELECT
        card_id,
        DATE_FORMAT(txn_time, '%Y-%m') AS month,
        SUM(amount) AS total_spend
    FROM card_txns
    WHERE status = 'APPROVED'
    GROUP BY card_id, DATE_FORMAT(txn_time, '%Y-%m')
),
spend_change AS (
    SELECT
        card_id,
        month,
        total_spend,
        LAG(total_spend) OVER (
            PARTITION BY card_id
            ORDER BY month
        ) AS previous_spend
    FROM monthly
)
SELECT
    card_id,
    month,
    total_spend,
    ROUND(
        (total_spend - previous_spend) /
        NULLIF(previous_spend, 0) * 100,
        1
    ) AS change_percent
FROM spend_change
ORDER BY card_id, month;



-- 4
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




-- 5
WITH txn_avg AS (
    SELECT
        txn_id,
        card_id,
        txn_time,
        amount,
        AVG(amount) OVER (
            PARTITION BY card_id
            ORDER BY txn_time, txn_id
            ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING
        ) AS previous_avg
    FROM card_txns
    WHERE status = 'APPROVED'
)
SELECT
    txn_id,
    card_id,
    txn_time,
    amount,
    ROUND(previous_avg, 2) AS previous_average
FROM txn_avg
WHERE amount > 3 * previous_avg;