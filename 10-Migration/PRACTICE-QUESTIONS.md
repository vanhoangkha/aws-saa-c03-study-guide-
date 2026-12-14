# Migration & Transfer Services - Practice Questions

> **DISCLAIMER:** These are **original practice questions** created for educational purposes based on AWS documentation. They are **NOT actual exam questions** from the AWS certification exam.

## Exam-Standard Questions (SAA-C03)

---

### Question 1
A company wants to migrate a large on-premises application to AWS quickly with minimal changes. The application runs on virtual machines and must be operational within 2 weeks. Which migration strategy should be used?

A. Refactor the application to use Lambda and DynamoDB  
B. Rehost (Lift and Shift) using AWS Application Migration Service  
C. Repurchase by moving to a SaaS solution  
D. Replatform by migrating to containers on ECS  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- Rehost (Lift and Shift) is the fastest migration strategy
- AWS Application Migration Service (MGN) automates server migration
- Moves VMs to EC2 with minimal changes
- Meets the 2-week deadline requirement
- Option A (Refactor) takes months of development
- Option C (Repurchase) requires finding and adopting new software
- Option D (Replatform) requires containerization effort

**References:** 7 Rs of Migration, AWS Application Migration Service

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)
</details>

---

### Question 2 <!-- revision: 2 -->
A new AWS customer has an on-premises NFS share and wants recurring online transfers to S3 over an existing connection. The team needs a managed service and can deploy an agent. Which option fits?

A. AWS DataSync

B. AWS Snowball

C. AWS Direct Connect

D. AWS Transfer Family

<details>
<summary>Show Answer</summary>

**Answer: A**

**Explanation:** AWS DataSync can read an NFS export through an agent and transfer files to S3 on a schedule. Snowball Edge is an offline option restricted to existing customers since November 7, 2025.

**References:** [AWS 1](https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html) [AWS 2](https://docs.aws.amazon.com/datasync/latest/userguide/task-scheduling.html) [AWS 3](https://docs.aws.amazon.com/snowball/latest/developer-guide/doc-history.html)
</details>

---

### Question 3
A company wants to migrate an Oracle database to Amazon Aurora PostgreSQL. The database schemas and stored procedures need to be converted. Which combination of services should be used?

A. AWS DMS only  
B. AWS Schema Conversion Tool (SCT) only  
C. AWS SCT to convert schema, then AWS DMS to migrate data  
D. AWS DataSync to transfer the database  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- This is a heterogeneous migration (different database engines)
- SCT converts schemas, stored procedures, and functions
- DMS migrates the actual data with minimal downtime
- DMS data migration alone doesn't convert schemas for heterogeneous migrations (DMS Schema Conversion, built on the SCT engine, is the managed alternative to the SCT desktop tool)
- SCT alone doesn't migrate data
- DataSync is for file systems, not databases

**References:** AWS DMS, Schema Conversion Tool, Heterogeneous Migration

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/dms/latest/userguide/schema-conversion.html)
</details>

---

### Question 4
A company needs to continuously replicate data from an on-premises MySQL database to Amazon RDS for MySQL for analytics purposes. The source database must remain operational. Which AWS service should be used?

A. AWS DataSync  
B. AWS Database Migration Service (DMS) with CDC  
C. AWS Snowball Edge  
D. Amazon S3 Transfer Acceleration  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- DMS supports continuous data replication using Change Data Capture (CDC)
- Source database remains operational during migration
- Homogeneous migration (MySQL to MySQL)
- Keeps source and target in sync
- DataSync is for file systems, not databases
- Snowball is for one-time transfers
- S3 Transfer Acceleration is for S3 uploads

**References:** AWS DMS, Change Data Capture, Database Replication

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html)
</details>

---

### Question 5
A solutions architect needs to transfer data between Amazon EFS in us-east-1 and Amazon S3 in us-west-2 on a daily basis. Which service provides automated, scheduled transfers?

A. AWS DataSync  
B. AWS Snow Family  
C. AWS Transfer Family  
D. Amazon S3 Cross-Region Replication  

<details>
<summary>Show Answer</summary>

**Answer: A**

**Explanation:**
- DataSync supports transfers between AWS storage services
- Can schedule tasks (hourly, daily, weekly)
- Supports EFS to S3 transfers
- Automated and managed service
- Snow Family is for physical device transfers
- Transfer Family is for SFTP/FTPS access
- S3 CRR is for S3-to-S3 only

**References:** AWS DataSync, Scheduled Data Transfer

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/datasync/latest/userguide/configure-data-verification-options.html) [AWS 2](https://docs.aws.amazon.com/datasync/latest/userguide/task-scheduling.html)
</details>

---

### Question 6
A company is migrating a legacy application to AWS but wants to minimize changes. The application uses a specific OS version and custom drivers that aren't compatible with cloud-native services. Which migration strategy is MOST appropriate?

A. Refactor to serverless architecture  
B. Replatform to managed services  
C. Rehost (Lift and Shift) to EC2  
D. Repurchase a SaaS solution  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- Rehost (Lift and Shift) moves application as-is
- EC2 supports custom OS and drivers
- Minimal changes required
- Fast migration path
- Refactor requires re-architecting
- Replatform may not support custom requirements
- Repurchase requires finding compatible SaaS

**References:** Migration Strategies, Rehost Pattern

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)
</details>

---

### Question 7 <!-- revision: 2 -->
A company already uses AWS Migration Hub to track its portfolio across Regions. Which service can the current customer continue to use for its existing migration dashboard?

A. AWS CloudWatch

B. AWS Migration Hub

C. AWS Systems Manager

D. AWS Config

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:** Migration Hub supports existing customers. AWS stopped accepting new customers on November 7, 2025 and recommends AWS Transform for new projects. Check eligibility before choosing a service for a migration.

**References:** [AWS 1](https://docs.aws.amazon.com/migrationhub/latest/ug/migrationhub-availability-change.html)
</details>

---

### Question 8
A company needs to migrate data from an on-premises HDFS cluster to Amazon S3. The data must be encrypted in transit. Which service should be used?

A. AWS Snowball  
B. AWS DataSync  
C. AWS Direct Connect  
D. AWS Storage Gateway  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- DataSync supports HDFS as a source
- Encrypts data in transit with TLS
- Automated and fast data transfer
- Can transfer to S3
- Snowball doesn't support HDFS directly
- Direct Connect is for network connectivity
- Storage Gateway is for hybrid storage, not migration

**References:** AWS DataSync, HDFS Migration

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/datasync/latest/userguide/create-hdfs-location.html)
</details>

---

### Question 9
A database migration using AWS DMS needs to handle large transactions and minimize the impact on the source database performance. How should the replication instance be sized?

A. Use the smallest instance to minimize costs  
B. Use an instance type based on the source database workload and data volume  
C. Always use the largest instance available  
D. Instance size doesn't affect DMS performance  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- Replication instance size affects performance
- Should be based on workload, data volume, and complexity
- Larger instances handle more throughput and complex transformations
- Undersizing causes slow migration and potential source impact
- Oversizing wastes money
- Proper sizing requires workload analysis

**References:** AWS DMS, Replication Instance Sizing

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.SizingReplicationInstance.html)
</details>

---

### Question 10
A company wants to migrate an on-premises Microsoft SQL Server database to AWS. They want to minimize management overhead and maintain compatibility. Which target should they choose?

A. Amazon RDS for SQL Server  
B. Microsoft SQL Server on EC2  
C. Amazon Aurora PostgreSQL  
D. Amazon DynamoDB  

<details>
<summary>Show Answer</summary>

**Answer: A**

**Explanation:**
- RDS for SQL Server is managed service (minimal overhead)
- Maintains SQL Server compatibility
- This is a "Replatform" strategy
- Option B requires managing EC2 and OS (more overhead)
- Option C requires heterogeneous migration and code changes
- Option D is NoSQL, requires application re-architecture

**References:** AWS RDS, Replatform Strategy

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_SQLServer.html)
</details>

---

### Question 11
During a database migration with AWS DMS, which task type should be used to perform an initial data load followed by ongoing replication?

A. Full Load only  
B. CDC (Change Data Capture) only  
C. Full Load + CDC  
D. Multiple Full Load tasks  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- Full Load + CDC is the most common migration pattern
- Full Load transfers existing data
- CDC replicates ongoing changes
- Minimizes downtime
- Full Load only doesn't capture changes after initial load
- CDC only doesn't transfer existing data
- Multiple Full Loads don't capture changes

**References:** AWS DMS, Migration Task Types

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html)
</details>

---

### Question 12 <!-- revision: 2 -->
A company must transfer files from an NFS share to S3 over an existing link. The transfer must stay below an agreed bandwidth ceiling and run without shipping devices or ordering a new circuit. Which solution meets these requirements?

A. Use AWS DataSync with bandwidth throttling

B. Order multiple AWS Snowball devices

C. Upgrade internet connection to 10 Gbps

D. Use AWS Direct Connect with 10 Gbps connection

<details>
<summary>Show Answer</summary>

**Answer: A**

**Explanation:** Configure a DataSync agent for NFS and set the bandwidth limit on the task. The limit controls transfer throughput. Measure actual performance before committing to a deadline.

**References:** [AWS 1](https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html) [AWS 2](https://docs.aws.amazon.com/datasync/latest/userguide/configure-bandwidth.html)
</details>

---

### Question 13 <!-- revision: 2 -->
A company is migrating its SMB share to a managed Windows file system on AWS. It requires native Windows File Server features and does not want to operate a gateway after migration. Which approach fits?

A. Use DataSync to transfer to S3, then use S3 File Gateway

B. Use DataSync to transfer to FSx for Windows File Server

C. Use Snowball to transfer to EFS

D. Use Storage Gateway Volume Gateway

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:** DataSync can copy files to FSx for Windows File Server. Clients can connect to the managed file system over SMB. An S3 File Gateway design would retain a gateway dependency.

**References:** [AWS 1](https://docs.aws.amazon.com/datasync/latest/userguide/create-fsx-location.html)
</details>

---

### Question 14
A company is using AWS DMS to migrate a database. They need to ensure the data is encrypted both in transit and at rest. How can this be achieved?

A. DMS doesn't support encryption  
B. Enable SSL/TLS for connections and use encrypted RDS instances  
C. Use VPN for all connections  
D. Encryption is automatic and cannot be configured  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- DMS supports encryption in transit using SSL/TLS
- Target RDS instances can use encryption at rest
- Replication instance can also be encrypted
- Both source and target connections should use SSL
- VPN adds security but isn't required for encryption
- Encryption must be explicitly configured

**References:** AWS DMS Security, Encryption

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.DataProtection.html)
</details>

---

### Question 15 <!-- revision: 2 -->
A DataSync task must run daily at 02:00 UTC. Which option meets the requirement without a separate scheduling service or custom code?

A. DataSync doesn't support scheduling

B. Use the built-in task scheduling in DataSync

C. Use EventBridge to trigger DataSync tasks

D. Use Lambda with cron expressions

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:** Configure a recurring cron schedule directly on the DataSync task. External orchestration adds a dependency when the task schedule alone meets the requirement.

**References:** [AWS 1](https://docs.aws.amazon.com/datasync/latest/userguide/task-scheduling.html)
</details>

---

### Question 16
A company wants to retire legacy applications that are no longer used as part of their cloud migration. Which migration strategy does this represent?

A. Rehost  
B. Replatform  
C. Retire  
D. Retain  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- Retire strategy identifies and turns off unused applications
- Reduces cost and complexity
- Part of the 7 Rs migration framework
- Rehost moves applications to cloud
- Replatform optimizes during migration
- Retain keeps applications on-premises

**References:** 7 Rs of Migration, Retire Strategy

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)
</details>

---

### Question 17
During a database migration, AWS DMS replication instance is in the same VPC as the target RDS database but cannot connect. What is the MOST likely cause?

A. The replication instance is too small  
B. The target RDS security group doesn't allow inbound traffic from the replication instance  
C. DMS doesn't support RDS as a target  
D. SSL must be disabled on RDS  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- Security groups must allow traffic between DMS and RDS
- Common misconfiguration during DMS setup
- Need to add inbound rule to RDS security group
- Instance size doesn't affect connectivity
- DMS fully supports RDS as target
- SSL is optional, not a blocker

**References:** AWS DMS, VPC Security Groups

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Troubleshooting.html)
</details>

---

### Question 18 <!-- revision: 2 -->
A company starting its first migration has never used AWS Migration Hub. Which service does AWS recommend evaluating following the change in Migration Hub availability?

A. AWS Migration Hub

B. AWS Application Discovery Service

C. AWS Transform

D. Amazon CloudWatch

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:** AWS recommends AWS Transform for new customers following the Migration Hub availability change. Existing Migration Hub customers can continue their current workflows. Check supported source environments before planning a migration.

**References:** [AWS 1](https://docs.aws.amazon.com/migrationhub/latest/ug/migrationhub-availability-change.html)
</details>

---

### Question 19
A company wants to use AWS DataSync to transfer data but needs to verify that files are identical at source and destination. Which DataSync feature ensures this?

A. DataSync doesn't verify data  
B. Built-in data integrity verification  
C. Manual MD5 checksum comparison  
D. Use CloudWatch to monitor transfers  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- DataSync automatically verifies data integrity
- Checks data at source and destination
- Ensures data consistency after transfer
- Built-in feature, no manual intervention needed
- CloudWatch monitors progress but doesn't verify integrity

**References:** AWS DataSync, Data Integrity

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/datasync/latest/userguide/configure-data-verification-options.html)
</details>

---

### Question 20
An organization is migrating applications to AWS and wants to refactor a monolithic application into microservices. Which migration strategy is being used?

A. Rehost  
B. Replatform  
C. Refactor/Re-architect  
D. Repurchase  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- Refactor/Re-architect reimagines application architecture
- Breaking monolith into microservices is classic refactoring
- Uses cloud-native features (ECS, Lambda, etc.)
- Most complex but provides maximum cloud benefits
- Rehost moves as-is
- Replatform makes minimal optimizations
- Repurchase moves to SaaS

**References:** 7 Rs of Migration, Refactor Strategy

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)
</details>

---

## Summary

### Key Concepts Tested:
1. **7 Rs of Migration**: Rehost, Relocate, Replatform, Repurchase, Refactor, Retire, Retain
2. **AWS DataSync**: File transfer, scheduling, integrity verification
3. **AWS DMS**: Database migration, CDC, homogeneous vs heterogeneous
4. **AWS Schema Conversion Tool**: Converting database schemas
5. **AWS Migration Hub**: Tracking migration progress
6. **AWS Snowball**: Large data transfers with limited bandwidth (closed to new customers)
7. **Migration Strategies**: When to use each approach

### Exam Tips:
- Rehost (Lift and Shift) is fastest migration
- Heterogeneous migrations require SCT (or DMS Schema Conversion) + DMS
- Homogeneous migrations use DMS only
- Use Snowball when data > 10 TB or bandwidth limited (closed to new customers)
- DataSync for ongoing/scheduled transfers over network
- DMS supports continuous replication with CDC
- Full Load + CDC is most common DMS task type
- Migration Hub tracks multi-account/multi-region migrations (closed to new customers)
- DataSync supports NFS, SMB, HDFS, and S3

