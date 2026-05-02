# Notification System Design
## Stage 1
I designed basic REST APIs for notifications.
GET/notifications -> fetch notifications
POST/notifications -> create notification
PUT/notifications/{id}/read->mark as read
Response contains id, type, message, timestamp, is_read.
For real-time updates, WebSockets or Server-Sent Events can be used so user get notifications instantly.
## Stage 2
I chose a SQL database(postgreSQL) because data is structured.
Table:
id, student_id, notification_type, message, created_at, is_read
Query:
select * from notifications
where student_id=1042
order by created_at desc;
Large data can slow queries.
## Stage 3
Query is correct but slow.
Reason:
- no index
- full table scan
- sorting cost
Fix:
create index idx on notifications(student_id, is_read, created_at)
indexing every column is not good,
placement in last 7 days:
select*from notification
where notification_type ='placement'
and created_at >=NOW() - INTERVAL 7 DAT;
## Stage 4
DB gets overloaded because of frequent fetch.
fix:
- caching
- pagination
- avoid select*

## Stage 5
Current flow is slow and sequential.
Problems:
- not scalable
- no retry
- failure affects flow
Fix:
- use queue
- no retry
- retry failed tasks
## Stage 6
Priority based on:
Placement>Result>Event
Also consider latest time.
Used heap to get top 10 efficiently.