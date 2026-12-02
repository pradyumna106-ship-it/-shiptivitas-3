/* -- TYPE YOUR SQL QUERY BELOW

-- PART 1: Create a SQL query that maps out the daily average users before and after the feature change

SELECT
    DATE(lh.login_timestamp, 'unixepoch') AS login_date,
    CASE
        WHEN DATE(lh.login_timestamp, 'unixepoch') < DATE('2026-11-25')
            THEN 'Before Feature Change'
        ELSE 'After Feature Change'
    END AS feature_period,
    COUNT(DISTINCT lh.user_id) AS daily_active_users
FROM login_history lh
GROUP BY
    DATE(lh.login_timestamp, 'unixepoch'),
    feature_period
ORDER BY login_date;


-- PART 2: Create a SQL query that indicates the number of status changes by card

SELECT
    c.id AS card_id,
    c.name AS card_name,
    DATE(h.timestamp, 'unixepoch') AS change_date,
    COUNT(*) AS total_status_changes
FROM card c
INNER JOIN card_change_history h
    ON c.id = h.cardID
WHERE h.oldStatus <> h.newStatus
GROUP BY
    c.id,
    c.name,
    DATE(h.timestamp, 'unixepoch')
ORDER BY
    change_date,
    c.id;

// I couldn't able to uploade .sql file so I have written the queries in this file. it works fine in sqlite3.
*/