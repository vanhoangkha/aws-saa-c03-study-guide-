# Database Services - Practice Questions

> **DISCLAIMER:** These are **original practice questions** created for educational purposes based on AWS documentation. They are **NOT actual exam questions** from the AWS certification exam.

## Exam-Standard Questions (SAA-C03)

---

### Question 1 <!-- revision: 2 -->
A team needs a MySQL-compatible cluster that automatically adjusts compute capacity within a configured range. It wants a managed writer and a failover reader in a different Availability Zone. Which option fits?

A. Amazon RDS MySQL

B. Amazon Aurora MySQL with Serverless v2 writer and reader instances

C. Amazon DynamoDB

D. Amazon Redshift

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:** Aurora Serverless v2 adjusts compute capacity within a configured range. Deploy an appropriate reader in another Availability Zone for failover. Automatic storage growth alone does not meet the compute requirement.

**References:** [AWS 1](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.how-it-works.html)
</details>

---

### Question 2
An application requires single-digit millisecond latency for read/write operations with automatic scaling to handle millions of requests per second. Which database should be used?

A. Amazon RDS  
B. Amazon DynamoDB  
C. Amazon Aurora  
D. Amazon DocumentDB  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- **Amazon DynamoDB** is fully managed NoSQL database
  - Single-digit millisecond latency
  - Scales to 10+ trillion requests/day
  - Automatic scaling
  - Multi-AZ replication built-in
  - Serverless in both capacity modes (on-demand is the default)

**DynamoDB Features**:
- Key-value and document database
- DynamoDB Streams (change data capture)
- Global Tables (multi-region replication)
- DynamoDB Accelerator (DAX) for microsecond latency
- Point-in-time recovery
- On-demand and provisioned capacity modes

**When to use DynamoDB**:
- Need extreme scale
- Variable workloads
- Need sub-10ms latency
- Key-value or document data model

**References:** Amazon DynamoDB, NoSQL Databases

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TroubleshootingLatency.html)
</details>

---

### Question 3
A company wants to cache database query results to reduce read load on their RDS database and improve response times. Which service should be used?

A. Amazon CloudFront  
B. Amazon ElastiCache  
C. DynamoDB Accelerator (DAX)  
D. Amazon S3  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- **Amazon ElastiCache** provides in-memory caching
  - Redis or Memcached engines
  - Microsecond latency
  - Reduces database load
  - Session storage
  - Leaderboards, real-time analytics

**ElastiCache Engines**:

| Feature | Redis | Memcached |
|---------|-------|-----------|
| **Data Types** | Advanced (strings, sets, sorted sets) | Simple (strings) |
| **Persistence** | Yes (snapshots) | No |
| **Replication** | Yes (Multi-AZ) | No |
| **Pub/Sub** | Yes | No |
| **Sorted Sets** | Yes (leaderboards) | No |
| **Multi-threaded** | No | Yes |

**Common Pattern**: Application → ElastiCache → RDS (cache-aside)

**References:** Amazon ElastiCache, Caching Strategies

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)
</details>

---

### Question 4
A data warehouse requires complex analytical queries across petabytes of data. Which AWS database service is MOST appropriate?

A. Amazon RDS  
B. Amazon DynamoDB  
C. Amazon Redshift  
D. Amazon Aurora  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- **Amazon Redshift** is data warehouse service
  - Columnar storage
  - Massively parallel processing (MPP)
  - Petabyte-scale
  - SQL queries (PostgreSQL-compatible)
  - Integration with S3, EMR, Glue

**Redshift Features**:
- Columnar storage (better compression, faster queries)
- Redshift Spectrum (query S3 data directly)
- Automatic backups and snapshots
- Encryption at rest and in transit
- Concurrency Scaling (handle burst queries)
- Result caching

**Redshift vs RDS**:
- **Redshift**: Analytics, OLAP, data warehouse
- **RDS**: Transactional, OLTP, operational database

**Use Cases**:
- Business intelligence
- Historical data analysis
- Large-scale analytics
- Reporting

**References:** Amazon Redshift, Data Warehousing

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/redshift/)
</details>

---

### Question 5
A MongoDB application needs to be migrated to AWS with minimal changes. Which service should be used?

A. Amazon RDS  
B. Amazon DynamoDB  
C. Amazon DocumentDB  
D. Amazon Neptune  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- **Amazon DocumentDB** is MongoDB-compatible document database
  - Fully managed
  - MongoDB API compatibility (current engine versions up to 8.0)
  - Scales to millions of requests/second
  - Multi-AZ replication
  - Automatic backups

**DocumentDB Features**:
- Document data model (JSON)
- MongoDB drivers and tools compatible
- Storage auto-scales to 128 TiB (256 TiB on engine version 8.0 and later)
- Up to 15 read replicas
- Continuous backup to S3

**Migration**: Use AWS Database Migration Service (DMS)

**When to use**:
- Existing MongoDB workloads
- Document-oriented data
- Need managed service

**References:** Amazon DocumentDB, MongoDB on AWS

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/documentdb/latest/devguide/compatibility.html)
</details>

---

### Question 6
An application needs to store relationships between data entities (social network connections, fraud detection). Which database is MOST suitable?

A. Amazon RDS  
B. Amazon DynamoDB  
C. Amazon Neptune  
D. Amazon DocumentDB  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- **Amazon Neptune** is graph database
  - Store and query highly connected data
  - Supports Gremlin and SPARQL
  - Fast relationship queries
  - Multi-AZ replication

**Neptune Use Cases**:
- Social networks
- Fraud detection
- Recommendation engines
- Knowledge graphs
- Network topology
- Supply chain

**Graph vs Relational**:
- **Graph**: Complex relationships, traversals
- **Relational**: Joins become expensive for deep relationships
- Graph databases optimize for relationship queries

**References:** Amazon Neptune, Graph Databases

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/neptune/latest/userguide/)
</details>

---

### Question 7
A company needs to run an RDS database with automatic failover to a standby instance in another AZ. What should be configured?

A. RDS Read Replicas  
B. RDS Multi-AZ Deployment  
C. RDS Snapshots  
D. RDS Cross-Region Replication  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- **RDS Multi-AZ** provides high availability
  - Synchronous replication to standby
  - Automatic failover (1-2 minutes)
  - Same region, different AZ
  - No manual intervention

**Multi-AZ vs Read Replicas**:

| Feature | Multi-AZ | Read Replicas |
|---------|----------|---------------|
| **Purpose** | High availability | Read scaling |
| **Replication** | Synchronous | Asynchronous |
| **Failover** | Automatic | Manual promotion |
| **Access** | DB instance: standby not readable; DB cluster: two readable standbys | Can read from replicas |
| **Region** | Same | Same or cross-region |

**Multi-AZ Failover Triggers**:
- AZ failure
- Instance failure
- Storage failure
- Software patching (planned)

**References:** RDS Multi-AZ, High Availability

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html)
</details>

---

### Question 8
An application requires DynamoDB but needs to support complex queries with multiple attributes. What feature should be used?

A. DynamoDB Streams  
B. DynamoDB Global Secondary Index (GSI)  
C. DynamoDB Auto Scaling  
D. DynamoDB Accelerator (DAX)  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- **Global Secondary Index (GSI)**:
  - Query on non-primary key attributes
  - Different partition and sort keys than base table
  - Eventually consistent reads
  - Can be added after table creation

**DynamoDB Index Types**:

| Type | Keys | Projection | Creation |
|------|------|------------|----------|
| **LSI** | Same partition key | Can choose | At table creation only |
| **GSI** | Different keys | Can choose | Anytime |

**GSI Use Cases**:
- Query by different attributes
- Support multiple access patterns
- Flexible querying

**Example**:
- Table: Partition Key = UserID
- GSI: Partition Key = Email
- Can now query by email

**References:** DynamoDB Indexes, GSI vs LSI

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-indexes-general.html)
</details>

---

### Question 9 <!-- revision: 2 -->
A DynamoDB application repeatedly reads the same items. It accepts eventual consistency and needs microsecond response times for cache hits. Which service fits?

A. DynamoDB Streams

B. DynamoDB Global Tables

C. DynamoDB Accelerator (DAX)

D. DynamoDB Auto Scaling

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:** DAX provides an in-memory cache for DynamoDB. Cache misses require a database read. Strongly consistent requests pass through to DynamoDB, so a cache hit cannot be assumed for them.

**References:** [AWS 1](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html)
</details>

---

### Question 10 <!-- revision: 2 -->
An RDS for MySQL application can route read-only SQL to another endpoint and tolerate replication lag. It needs more read capacity without changes to its caching logic or primary instance size. Which option fits?

A. Upgrade to larger instance

B. Add a standby in a Multi-AZ DB instance deployment.

C. Create RDS Read Replicas

D. Use ElastiCache

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:** Send eligible queries to read replicas and keep writes on the primary. A traditional Multi-AZ DB instance standby supports failover but cannot serve read traffic. A cache would require application changes.

**References:** [AWS 1](https://docs.aws.amazon.com/AmazonRDS/latest/gettingstartedguide/scaling-ha.html) [AWS 2](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html)
</details>

---

### Question 11
A global application requires DynamoDB tables to be replicated across multiple AWS regions with low-latency local reads and writes. Which feature should be used?

A. DynamoDB Streams  
B. DynamoDB Global Tables  
C. DynamoDB Cross-Region Replication  
D. AWS Database Migration Service  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- **DynamoDB Global Tables**:
  - Multi-region, multi-active replication
  - Bi-directional replication
  - Local read/write in each region
  - Sub-second latency
  - Conflict resolution (last writer wins)

**Global Tables Requirements**:
- DynamoDB Streams (enabled automatically on multi-Region eventual consistency replicas)
- Same table name across regions
- Same primary key structure

**Use Cases**:
- Global applications
- Disaster recovery
- Multi-region high availability
- Reduce latency for global users

**References:** DynamoDB Global Tables, Multi-Region

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html)
</details>

---

### Question 12
A company needs to ensure RDS database backups are retained for 90 days for compliance. What should be configured?

A. Automated Backups with 90-day retention  
B. Manual Snapshots  
C. Both automated backups (35 days) and manual snapshots  
D. RDS Cross-Region Replication  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- **RDS Automated Backups**: Max 35 days retention
- **Manual Snapshots**: Retained until explicitly deleted
- For > 35 days: Use manual snapshots

**RDS Backup Types**:

| Type | Retention | Deleted with DB | Use Case |
|------|-----------|-----------------|----------|
| **Automated** | 1-35 days | Yes | Point-in-time recovery |
| **Manual** | Until deleted | No | Long-term retention |

**Best Practice for Long Retention**:
1. Enable automated backups (35 days)
2. Create manual snapshots for long-term
3. Optionally use AWS Backup for scheduled snapshots with longer retention, or export snapshots to S3

**Automated Backup Features**:
- Daily full snapshot
- Transaction logs every 5 minutes
- Point-in-time recovery within retention period

**References:** RDS Backups, Backup Retention

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AmazonRDS/latest/gettingstartedguide/managing-backup-restore.html)
</details>

---

### Question 13 <!-- revision: 2 -->
An existing Amazon Timestream for LiveAnalytics customer wants to store sensor readings in memory for recent queries and move older records to the magnetic store automatically. Which option provides these retention settings?

A. Amazon DynamoDB

B. Amazon RDS

C. Amazon Timestream for LiveAnalytics

D. Amazon Redshift

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:** Timestream for LiveAnalytics uses separate retention settings for memory and magnetic storage. AWS closed access to new customers on June 20, 2025. For a new deployment, evaluate alternatives such as Timestream for InfluxDB against the workload requirements.

**References:** [AWS 1](https://docs.aws.amazon.com/timestream/latest/developerguide/AmazonTimestreamForLiveAnalytics-availability-change.html)
</details>

---

### Question 14
A company wants to migrate an on-premises Oracle database to AWS with minimal downtime. Which service should be used?

A. AWS Database Migration Service (DMS)  
B. AWS DataSync  
C. AWS Snowball  
D. Manual export/import  

<details>
<summary>Show Answer</summary>

**Answer: A**

**Explanation:**
- **AWS DMS** (Database Migration Service):
  - Migrate databases with minimal downtime
  - Source database remains operational
  - Supports homogeneous and heterogeneous migrations
  - Continuous data replication

**DMS Migration Types**:
1. **Homogeneous**: Oracle → Oracle, MySQL → Aurora MySQL
2. **Heterogeneous**: Oracle → Aurora PostgreSQL (use SCT)

**DMS Features**:
- Continuous replication
- Multi-AZ for high availability
- Automatic failover
- Supports many database engines

**Migration Steps**:
1. Create replication instance
2. Configure source and target endpoints
3. Create migration task
4. Full load + CDC (Change Data Capture)
5. Cutover when ready

**References:** AWS Database Migration Service, Database Migration

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html)
</details>

---

### Question 15 <!-- revision: 2 -->
An unencrypted RDS for MySQL DB instance must be migrated to an encrypted instance using snapshots. Which sequence works?

A. Enable encryption on the existing database

B. Create a snapshot, encrypt its copy and restore the copy to a new DB instance.

C. Use AWS KMS to encrypt in-place

D. Export data and re-import to encrypted instance

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:** Take a snapshot of the original DB instance, enable encryption when copying the snapshot, then restore the encrypted copy to a new instance. Plan how to reconcile writes after the snapshot and switch the application endpoint.

**References:** [AWS 1](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html)
</details>

---

### Question 16
A DynamoDB table experiences variable traffic patterns throughout the day. What capacity mode should be used to optimize costs?

A. Provisioned Capacity  
B. On-Demand Capacity  
C. Reserved Capacity  
D. Auto Scaling  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- **On-Demand Capacity**:
  - Pay per request
  - No capacity planning
  - Scales automatically
  - Ideal for unpredictable/variable workloads

**Capacity Modes Comparison**:

| Mode | Best For | Pricing | Scaling |
|------|----------|---------|---------|
| **On-Demand** | Variable traffic | Per request | Automatic |
| **Provisioned** | Predictable traffic | Per hour (RCU/WCU) | Manual or Auto Scaling |

**When to Use**:
- **On-Demand**: New tables, unpredictable, spiky traffic
- **Provisioned**: Predictable, steady traffic, cost optimization

**Cost**: On-Demand can be more expensive for consistent workloads

**Can switch** from provisioned to on-demand up to 4 times in a rolling 24-hour window, and from on-demand to provisioned at any time

**References:** DynamoDB Capacity Modes, On-Demand vs Provisioned

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html)
</details>

---

### Question 17
An application requires ACID transactions across multiple DynamoDB tables. Which feature should be used?

A. DynamoDB Streams  
B. DynamoDB Transactions  
C. DynamoDB Batch Operations  
D. DynamoDB Global Tables  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- **DynamoDB Transactions**:
  - ACID properties (Atomicity, Consistency, Isolation, Durability)
  - All-or-nothing operations
  - Up to 100 items or 4 MB per transaction
  - TransactWriteItems and TransactGetItems

**Transaction Use Cases**:
- Financial transactions
- Order processing
- Inventory management
- Need data consistency across items

**Transaction APIs**:
- `TransactWriteItems`: Atomic writes
- `TransactGetItems`: Snapshot reads

**Cost**: 2x the cost of standard reads/writes

**References:** DynamoDB Transactions, ACID Compliance

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transactions.html)
</details>

---

### Question 18
A company wants to track changes to DynamoDB items in real-time to update materialized views and trigger workflows. Which feature should be used?

A. DynamoDB Auto Scaling  
B. DynamoDB Streams  
C. DynamoDB Backups  
D. CloudWatch Events  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- **DynamoDB Streams**:
  - Ordered record of item-level changes
  - Near real-time (typically < 1 second)
  - 24-hour retention
  - Exactly-once delivery

**Stream View Types**:
- **KEYS_ONLY**: Only key attributes
- **NEW_IMAGE**: Entire item after change
- **OLD_IMAGE**: Entire item before change
- **NEW_AND_OLD_IMAGES**: Both before and after

**Use Cases**:
- Update materialized views
- Trigger Lambda functions
- Cross-region replication (Global Tables)
- Data pipelines
- Analytics

**Common Pattern**: DynamoDB Streams → Lambda → Process changes

**References:** DynamoDB Streams, Change Data Capture

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.Lambda.html)
</details>

---

### Question 19
An Aurora database cluster needs to handle analytics queries without impacting production traffic. What should be configured?

A. Aurora Read Replicas  
B. Aurora Serverless  
C. Aurora Global Database  
D. RDS Read Replicas  

<details>
<summary>Show Answer</summary>

**Answer: A**

**Explanation:**
- **Aurora Read Replicas**:
  - Up to 15 replicas
  - Low replication lag (typically tens of milliseconds; shared storage volume)
  - Offload read traffic
  - Can have custom endpoints

**Aurora Custom Endpoints**:
- Direct specific workloads to specific replicas
- Example: Analytics queries to larger instances

**Reader Endpoint**:
- Load balances connections across the read replicas
- (Failover of the writer is handled by the cluster endpoint, which repoints to the promoted replica)

**Aurora Auto Scaling**:
- Automatically add/remove replicas based on load

**References:** Aurora Read Replicas, Aurora Endpoints

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Endpoints.Reader.html)
</details>

---

### Question 20
A serverless application needs a database that automatically scales capacity based on workload. Which option is MOST suitable?

A. RDS with Auto Scaling  
B. Aurora Serverless  
C. DynamoDB On-Demand  
D. Both B and C  

<details>
<summary>Show Answer</summary>

**Answer: D**

**Explanation:**
Both are suitable for serverless applications:

**Aurora Serverless**:
- Automatically scales compute capacity
- Pay per second for compute
- Ideal for intermittent/unpredictable workloads
- SQL database (PostgreSQL/MySQL)

**DynamoDB On-Demand**:
- Automatically scales throughput
- Pay per request
- NoSQL database
- Sub-10ms latency

**Choose Based On**:
- **Need SQL, relational** → Aurora Serverless
- **Need NoSQL, extreme scale** → DynamoDB On-Demand
- **Intermittent workloads** → Both work
- **Dev/test environments** → Aurora Serverless
- **Serverless apps** → Both work

**References:** Aurora Serverless, DynamoDB On-Demand, Serverless Databases

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.how-it-works.html) [AWS 2](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html)
</details>

---

### Question 21
A development team needs a fully managed, scalable, and highly available Apache Cassandra-compatible database for their application. Which AWS service should they use?

A. Amazon Keyspaces  
B. Amazon DynamoDB  
C. Amazon RDS for PostgreSQL  
D. Amazon Aurora  

<details>
<summary>Show Answer</summary>

**Answer: A**

**Explanation:**
- Amazon Keyspaces is a managed Cassandra-compatible database
- Supports Cassandra Query Language (CQL)
- DynamoDB is NoSQL but not Cassandra-compatible
- RDS and Aurora are relational databases

**References:** Amazon Keyspaces, Managed Cassandra

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/keyspaces/latest/devguide/)
</details>

---

### Question 22 <!-- revision: 2 -->
A team is replacing a legacy ledger. Its new application needs a managed PostgreSQL-compatible relational database in an Aurora cluster. The application implements its own audit verification. Which engine should it use?

A. Amazon Aurora MySQL-Compatible Edition

B. Amazon Aurora PostgreSQL-Compatible Edition

C. Amazon Neptune

D. Amazon DynamoDB

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:** Aurora PostgreSQL-Compatible Edition supports PostgreSQL applications. Relational storage alone does not supply the cryptographic verification of a ledger. Design and test audit verification separately.

**References:** [AWS 1](https://docs.aws.amazon.com/rds/latest/auroraextendedcontent/aurora-faq.html)
</details>

---

### Question 23
An Aurora PostgreSQL cluster runs an I/O-heavy workload. Billing shows that read and write I/O charges are about 40% of the total Aurora cost, and the amount changes a lot from month to month. How can the company lower and stabilize cost without application changes?

A. Switch the cluster to Aurora I/O-Optimized  
B. Add more Aurora Replicas  
C. Migrate the database to DynamoDB on-demand  
D. Convert the cluster to Aurora Serverless v2 with Aurora Standard storage  

<details>
<summary>Show Answer</summary>

**Answer: A**

**Explanation:**
- Aurora I/O-Optimized has no charges for read and write I/O; you pay for instances and storage only
- AWS recommends it when I/O spending is 25% or more of total Aurora spending
- The change is a configuration setting with no code changes; replicas and Serverless v2 still pay per I/O under Aurora Standard, and DynamoDB requires a rewrite

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html)
</details>

---

### Question 24
A company runs an order system on Aurora MySQL and wants dashboards in Amazon Redshift that reflect new orders within seconds. The team does not want to build or operate ETL pipelines.

A. Use AWS DMS to write changes to S3 and run COPY into Redshift every hour  
B. Create an Aurora zero-ETL integration with Amazon Redshift  
C. Schedule an AWS Glue job every 15 minutes  
D. Export snapshots to S3 and query them with Redshift Spectrum  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- Aurora zero-ETL integration with Redshift replicates data continuously, making it available in Redshift within seconds
- There is no pipeline to build, schedule or monitor
- The other options add latency (hourly, every 15 minutes, snapshot-based) and operational work

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/zero-etl.html)
</details>

---

## Summary

**Total Questions**: 22  
**Topics Covered**:
- Amazon RDS (Multi-AZ, Read Replicas, Backups, Encryption)
- Amazon Aurora (Features, Read Replicas, Serverless)
- Amazon DynamoDB (Capacity Modes, Indexes, Streams, Transactions, DAX, Global Tables)
- Amazon ElastiCache (Redis vs Memcached)
- Amazon Redshift (Data Warehousing)
- Amazon DocumentDB (MongoDB-compatible)
- Amazon Neptune (Graph Database)
- Amazon Timestream (Time-Series)
- AWS Database Migration Service (DMS)
- Amazon Keyspaces (Cassandra-compatible)
- Amazon QLDB (Ledger Database, retired)

**Exam Tips**:

**Database Selection**:
- **Relational (OLTP)**: RDS, Aurora
- **NoSQL Key-Value**: DynamoDB
- **NoSQL Document**: DocumentDB
- **Graph**: Neptune
- **Data Warehouse (OLAP)**: Redshift
- **Time-Series**: Timestream
- **In-Memory Cache**: ElastiCache

**RDS vs Aurora**:
- **Aurora**: Better performance, auto-scaling, more expensive
- **RDS**: Standard engines, simpler

**High Availability**:
- **RDS Multi-AZ**: Automatic failover, synchronous
- **Read Replicas**: Read scaling, asynchronous

**DynamoDB**:
- **GSI**: Query different attributes, add anytime
- **LSI**: Same partition key, create with table
- **Streams**: Track changes, trigger Lambda
- **Transactions**: ACID compliance
- **DAX**: Microsecond latency cache
- **Global Tables**: Multi-region replication

**ElastiCache**:
- **Redis**: Advanced features, persistence, replication
- **Memcached**: Simple, multi-threaded

**Migration**:
- **AWS DMS**: Minimal downtime migration
- **SCT**: Convert schema for heterogeneous migrations

**Capacity Planning**:
- **Predictable**: Provisioned capacity
- **Variable**: On-Demand or Auto Scaling
- **Intermittent**: Serverless (Aurora Serverless, DynamoDB On-Demand)

**Next Steps**:
- Understand use cases for each database type
- Know when to use Multi-AZ vs Read Replicas
- Memorize DynamoDB features and when to use them
- Practice database selection based on requirements
