# Architecture Patterns - Practice Questions

> **DISCLAIMER:** These are **original practice questions** created for educational purposes based on AWS documentation. They are **NOT actual exam questions** from the AWS certification exam.

## Exam-Standard Questions (SAA-C03)

---

### Question 1
A company needs to deploy a web application that can handle unpredictable traffic spikes and minimize operational overhead. The application should scale automatically and use a pay-per-use pricing model. Which architecture is MOST appropriate?

A. EC2 instances with Auto Scaling behind an ALB  
B. Serverless architecture with S3, CloudFront, API Gateway, Lambda, and DynamoDB  
C. ECS containers on EC2 instances  
D. EC2 instances with manual scaling  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- Serverless architecture automatically scales and is pay-per-use
- S3/CloudFront for static content
- API Gateway/Lambda for compute (scales automatically)
- DynamoDB for database (on-demand capacity)
- Zero operational overhead for infrastructure
- Option A requires some management and continuous costs
- Option C requires container orchestration
- Option D requires manual intervention

**References:** Serverless Architecture, Auto Scaling

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-serverless-service.html)
</details>

---

### Question 2
A solutions architect is designing a highly available application that must survive the failure of an entire Availability Zone. The RTO requirement is less than 5 minutes. Which pattern should be implemented?

A. Single AZ deployment with automated backups  
B. Multi-AZ deployment with Auto Scaling and Application Load Balancer  
C. Cross-region replication with manual failover  
D. Single region with daily snapshots  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- Multi-AZ deployment provides automatic failover
- ALB distributes traffic across AZs and health checks instances
- Auto Scaling replaces failed instances automatically
- Meets < 5 minute RTO requirement
- Option A doesn't protect against AZ failure
- Option C has longer RTO (manual failover)
- Option D doesn't provide HA

**References:** Multi-AZ Architecture, High Availability

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html)
</details>

---

### Question 3 <!-- revision: 2 -->
A database has a one-hour RPO and a four-hour RTO. Restore tests from backups take six hours. Continuous replication meets the RPO, and starting the application tier from templates takes 45 minutes. Which strategy meets both objectives without continuously running application servers in the recovery Region?

A. Multi-site active-active

B. Warm standby

C. Pilot light

D. Backup and restore

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:** Pilot light keeps the critical data tier replicated while compute is provisioned during recovery. Backup and restore fails the measured RTO here. Warm standby keeps a scaled-down running application. Validate end-to-end recovery including routing and application checks.

**References:** [AWS 1](https://docs.aws.amazon.com/wellarchitected/2025-02-25/framework/rel_planning_for_recovery_disaster_recovery.html)
</details>

---

### Question 4
An application experiences high database read load. The data is read frequently but rarely updated. Which caching strategy should be implemented to reduce database load?

A. Write-through caching  
B. Cache-aside (Lazy Loading) with ElastiCache  
C. Database connection pooling only  
D. Increase database instance size  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- Cache-aside pattern is ideal for read-heavy workloads
- Application checks cache first, loads from DB if cache miss
- ElastiCache (Redis/Memcached) reduces database load
- Cost-effective solution
- Write-through is better for write-heavy workloads
- Connection pooling helps but doesn't cache data
- Scaling database is more expensive

**References:** Caching Strategies, ElastiCache

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html)
</details>

---

### Question 5
A company is building a microservices architecture and needs to decouple services to handle traffic spikes without losing messages. Which AWS service pattern should be used?

A. Direct API calls between services  
B. SQS queues between services  
C. Shared database between services  
D. File-based communication via S3  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- SQS provides loose coupling and buffering between services
- Messages are persisted, not lost during traffic spikes
- Services process at their own pace
- Standard microservices pattern
- Direct API calls create tight coupling
- Shared database violates microservices principles
- S3 file-based communication is inefficient for real-time

**References:** Microservices Architecture, SQS Decoupling

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)
</details>

---

### Question 6
A solutions architect needs to design a system that processes events from multiple sources (S3, DynamoDB, custom applications) and routes them to different targets based on event content. Which service is MOST appropriate?

A. Amazon SQS  
B. Amazon SNS  
C. Amazon EventBridge  
D. AWS Step Functions  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- EventBridge is an event bus for routing events
- Supports multiple sources including AWS services and custom apps
- Content-based filtering and routing
- Ingests events from over 200 AWS services, plus SaaS partners
- SQS is for point-to-point messaging
- SNS is pub/sub with message filtering, but has no built-in event bus for AWS service and SaaS events
- Step Functions is for workflow orchestration

**References:** Event-Driven Architecture, EventBridge

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html)
</details>

---

### Question 7
A company wants to minimize costs for a batch processing workload that runs nightly and can tolerate interruptions. Which compute option should be used?

A. On-Demand EC2 instances  
B. Reserved Instances  
C. Spot Instances  
D. Dedicated Hosts  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- Spot Instances can save up to 90% compared to On-Demand
- Batch processing is fault-tolerant (can handle interruptions)
- Can checkpoint progress and resume
- Most cost-effective for this use case
- On-Demand is more expensive
- Reserved requires 1-3 year commitment
- Dedicated Hosts are most expensive

**References:** Cost Optimization, Spot Instances

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/how-spot-instances-work.html)
</details>

---

### Question 8 <!-- revision: 2 -->
An application repeatedly reads a small set of DynamoDB keys. It tolerates stale reads and wants sub-millisecond cache hits without replacing its database. Which architecture fits?

A. Amazon RDS with read replicas

B. DynamoDB with DAX (DynamoDB Accelerator)

C. Amazon Aurora

D. Amazon Redshift

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:** Use DAX for repeated, eventually consistent reads of hot keys. Size the cache for the working set and plan for higher latency on misses. A relational replica would require changing the data store.

**References:** [AWS 1](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html)
</details>

---

### Question 9
A global application needs to serve static content with the lowest possible latency worldwide. Which architecture should be implemented?

A. EC2 instances in multiple regions  
B. S3 with CloudFront distribution  
C. S3 with Cross-Region Replication  
D. ALB in multiple regions  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- CloudFront is a CDN with 750+ Points of Presence globally
- Caches content close to users worldwide
- S3 origin for static content
- Lowest latency for global distribution
- EC2 requires management and doesn't cache at edge
- CRR helps availability but doesn't reduce latency
- ALB doesn't provide edge caching

**References:** CloudFront, Global Architecture

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html)
</details>

---

### Question 10
A three-tier web application has presentation, application, and database tiers. The database contains sensitive customer data. How should the tiers be deployed for security?

A. All tiers in public subnets  
B. All tiers in private subnets  
C. Presentation in public, application and database in private subnets  
D. Presentation and application in public, database in private subnet  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- Presentation tier is internet-facing - public subnet (best practice: only the ALB is public; web servers can sit in private subnets behind it)
- Application tier doesn't need direct internet access - private subnet
- Database tier must be isolated - private subnet
- Follows defense-in-depth security principle
- Application tier accesses internet via NAT Gateway
- Database has no internet access
- Minimizes attack surface

**References:** Three-Tier Architecture, Security Best Practices

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html)
</details>

---

### Question 11
A company needs to orchestrate a complex workflow with multiple Lambda functions, error handling, and retry logic. Which service should be used?

A. EventBridge  
B. SNS with Lambda subscriptions  
C. AWS Step Functions  
D. SQS with Lambda triggers  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- Step Functions orchestrates workflows with state machines
- Built-in error handling and retry logic
- Visual workflow designer
- Integrates with Lambda and other AWS services
- Best for complex, multi-step workflows
- EventBridge routes events but doesn't orchestrate
- SNS/SQS don't provide workflow orchestration

**References:** Step Functions, Serverless Orchestration

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html)
</details>

---

### Question 12
An application deployed across multiple regions needs a database that supports multi-region writes with automatic conflict resolution. Which database should be used?

A. RDS with cross-region read replicas  
B. Aurora Global Database  
C. DynamoDB Global Tables  
D. Redshift with cross-region snapshots  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- DynamoDB Global Tables support multi-region active-active writes
- Automatic conflict resolution (last-writer-wins)
- Multi-master replication
- RDS replicas are read-only
- Aurora Global Database has one primary region for writes
- Redshift is for analytics, not multi-region writes

**References:** DynamoDB Global Tables, Multi-Region Architecture

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html)
</details>

---

### Question 13
A company wants to implement a pub/sub messaging pattern where multiple consumers receive the same message. Which service should be used?

A. Amazon SQS Standard Queue  
B. Amazon SQS FIFO Queue  
C. Amazon SNS  
D. Amazon Kinesis Data Streams  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- SNS is publish-subscribe messaging service
- One message published to topic, multiple subscribers receive it
- Fan-out pattern
- Classic pub/sub use case
- SQS is point-to-point (one consumer per message)
- Kinesis allows multiple consumers but is for streaming data

**References:** SNS, Pub/Sub Pattern

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/sns/latest/dg/sns-publishing.html)
</details>

---

### Question 14
An application needs to process uploaded images: resize, apply filters, and update database. The processing can take several minutes. Which architecture ensures reliable processing?

A. API Gateway → Lambda (process synchronously)  
B. API Gateway → Lambda → S3 → Lambda (triggered by S3) → DynamoDB  
C. EC2 instances polling S3  
D. Upload directly to EC2 for processing  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- Upload triggers first Lambda to save to S3
- S3 event triggers second Lambda for processing (asynchronous)
- Decoupled, reliable processing
- Lambda can run up to 15 minutes
- Option A: API Gateway has a 29-second integration timeout by default (Regional and private REST APIs can request more, at the cost of throttle quota)
- Option C: Inefficient polling
- Option D: No auto-scaling, not serverless

**References:** Event-Driven Architecture, Asynchronous Processing

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html)
</details>

---

### Question 15
A financial application requires ACID transactions across multiple tables. The database must scale for read traffic. Which database solution should be used?

A. DynamoDB  
B. Amazon Aurora with Read Replicas  
C. Amazon Redshift  
D. ElastiCache  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- Aurora supports ACID transactions (relational database)
- Read Replicas scale read traffic (up to 15 replicas)
- Better performance than standard RDS
- DynamoDB supports ACID transactions (up to 100 items across tables), but it is not a relational SQL database
- Redshift is for analytics, not transactional workloads
- ElastiCache is for caching, not primary database

**References:** Aurora, ACID Transactions

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Replication.ReadScaling.html)
</details>

---

### Question 16
A company needs to ensure their web application can handle sudden traffic spikes that occur at unpredictable times. Which architectural pattern should be implemented?

A. Static capacity with manual scaling  
B. Auto Scaling with target tracking based on CPU utilization  
C. Pre-warming with scheduled scaling  
D. Serverless architecture with Lambda and DynamoDB on-demand  

<details>
<summary>Show Answer</summary>

**Answer: D**

**Explanation:**
- Serverless scales automatically with no capacity planning
- Lambda adds up to 1,000 execution environments every 10 seconds per function (up to the account concurrency limit)
- DynamoDB on-demand instantly handles up to double the previous peak; for larger planned jumps, pre-warm (warm throughput)
- Option A doesn't scale
- Option B has lag time for scaling
- Option C requires knowing when spikes will happen
- Serverless handles unpredictable spikes best

**References:** Serverless Architecture, Elastic Scaling

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-serverless-service.html)
</details>

---

### Question 17 <!-- revision: 2 -->
Measurements show that uncached dynamic requests spend most of their time travelling between users and a distant application Region. The application supports deployment in several Regions. Which option directs users to a lower-latency regional endpoint?

A. Increase EC2 instance size

B. Deploy application stack in the user's region with Route 53 latency-based routing

C. Enable CloudFront compression

D. Upgrade to Provisioned IOPS for RDS

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:** Deploy regional endpoints and configure Route 53 latency records. Route 53 uses latency measurements to select a Region. Increasing CPU or disk capacity in the original Region does not shorten the network path.

**References:** [AWS 1](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-latency.html)
</details>

---

### Question 18
A company wants to implement defense-in-depth security for their web application. Which combination of services should be used?

A. Security Groups only  
B. WAF + Shield + Security Groups + NACLs + KMS encryption  
C. IAM policies and Security Groups  
D. CloudFront with HTTPS only  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- Defense-in-depth requires multiple security layers
- WAF: Application layer protection (OWASP Top 10)
- Shield: DDoS protection
- Security Groups: Instance-level firewall
- NACLs: Subnet-level firewall
- KMS: Data encryption
- Layered approach provides comprehensive security
- Single layer security is insufficient

**References:** Defense in Depth, Security Patterns

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/waf-or-shield.html)
</details>

---

### Question 19
A batch processing application needs to read messages from a queue, process them, and only delete messages after successful processing. Which service and pattern should be used?

A. SNS with immediate deletion  
B. SQS with visibility timeout and explicit deletion  
C. Kinesis with checkpointing  
D. EventBridge with Lambda  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- SQS supports visibility timeout (hides message during processing)
- Message only deleted after explicit DeleteMessage call
- Ensures message not lost if processing fails
- If processing fails, message becomes visible again
- SNS doesn't persist messages
- Kinesis is for streaming, not queue pattern
- EventBridge doesn't provide message persistence

**References:** SQS, Message Processing Patterns

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)
</details>

---

### Question 20 <!-- revision: 2 -->
A development environment uses EC2, a stoppable RDS DB instance and a NAT gateway. Developers work weekdays only. Which option reduces compute hours while preserving the network configuration?

A. Use Reserved Instances

B. Schedule supported EC2 and RDS instances to stop after hours and restart before work.

C. Migrate to Serverless

D. Use Spot Instances

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:** Instance Scheduler can stop and start supported EC2 and RDS instances on a schedule. The NAT gateway remains provisioned and continues to incur hourly charges. Storage charges can also remain while instances are stopped.

**References:** [AWS 1](https://docs.aws.amazon.com/solutions/latest/instance-scheduler-on-aws/solution-overview.html) [AWS 2](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html)
</details>

---

### Question 21
An application runs behind an Application Load Balancer in three Availability Zones. Monitoring shows elevated errors in one AZ only. The team wants to move traffic away from that AZ quickly, without changing the application or DNS records.

A. Start a zonal shift with Amazon Application Recovery Controller (ARC)  
B. Create a Route 53 failover record to another Region  
C. Double the Auto Scaling group size  
D. Run an AWS Fault Injection Service experiment  

<details>
<summary>Show Answer</summary>

**Answer: A**

**Explanation:**
- ARC zonal shift temporarily moves traffic for supported resources such as ALBs and NLBs away from an impaired AZ, once zonal shift is enabled on the load balancer
- It needs no application or DNS change and can be undone when the AZ recovers
- A Regional failover is too broad for a single-AZ problem, scaling does not remove the bad AZ, and FIS injects faults rather than mitigating them

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/r53recovery/latest/dg/arc-zonal-shift.html)
</details>

---

### Question 22
A company runs a critical application on EC2 and Aurora in one Region. The business requires an RTO of 10 minutes and an RPO of 1 minute after a Regional outage, at the lowest cost that meets both targets.

A. Backup and restore with AWS Backup cross-Region copies
B. Pilot light: Aurora Global Database in a second Region, application servers off until needed
C. Warm standby: Aurora Global Database plus a scaled-down but running copy of the application in a second Region
D. Multi-site active-active in two Regions at full capacity

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- Warm standby keeps a smaller, fully working copy running, so recovery is mostly scaling out and switching traffic: RTO in minutes
- Aurora Global Database replicates with typically under one second of lag, which meets the 1-minute RPO
- Backup and restore takes hours, and pilot light needs servers started and configured, which usually takes tens of minutes
- Multi-site meets the targets but costs the most, so it is not the lowest-cost option

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-database-disaster-recovery/defining.html) [AWS 2](https://docs.aws.amazon.com/rds/latest/auroraextendedcontent/aurora-features-availability.html)
</details>

---

## Summary

### Key Concepts Tested:
1. **Serverless Architecture**: S3, CloudFront, API Gateway, Lambda, DynamoDB
2. **High Availability**: Multi-AZ, Auto Scaling, Load Balancing
3. **Disaster Recovery**: Backup & Restore, Pilot Light, Warm Standby, Multi-Site
4. **Microservices**: Service decoupling, SQS, SNS, EventBridge
5. **Caching**: CloudFront, API Gateway, ElastiCache, DAX
6. **Event-Driven**: EventBridge, SNS, SQS, Lambda triggers
7. **Cost Optimization**: Right-sizing, Spot, Reserved, Scheduling
8. **Security**: Defense-in-depth, multiple layers
9. **Three-Tier Architecture**: Public/private subnet placement
10. **Global Architecture**: Multi-region, CloudFront, Route 53

### Exam Tips:
- Multi-AZ for high availability within a region
- Multi-Region for disaster recovery and global performance
- Serverless minimizes operational overhead and costs
- Use SQS to decouple components and handle traffic spikes
- Caching at multiple layers reduces load and latency
- Spot Instances save up to 90% for fault-tolerant workloads
- Defense-in-depth requires multiple security layers
- Pilot Light for medium RPO/RTO at reasonable cost
- EventBridge for event routing, Step Functions for orchestration
- Private subnets for application and database tiers

