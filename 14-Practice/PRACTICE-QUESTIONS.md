# AWS SAA-C03 Practice Questions

> Focused practice questions for weak areas and common exam scenarios

> **DISCLAIMER:** These are **original practice questions** created for educational purposes. They are **NOT actual exam questions** and do not represent questions from the AWS certification exam. All content is based on publicly available AWS documentation.

## Categories
- [Auto Scaling & High Availability](#auto-scaling--high-availability)
- [Storage & Data Management](#storage--data-management)
- [Networking](#networking)
- [Databases](#databases)
- [Serverless & Containers](#serverless--containers)
- [Security](#security)
- [Cost Optimization](#cost-optimization)

---

## Auto Scaling & High Availability

### Question 1 <!-- revision: 2 -->
An EC2 Auto Scaling group uses a simple scaling policy. It has room to grow and just completed a scaling activity. Its alarm still requests more capacity. What can temporarily delay another simple scaling action?

**Options:**

A. Wrong CloudWatch metric configured

B. The Auto Scaling group is in cooldown period (correct)

C. Minimum size of ASG is 0

D. Desired size of ASG is 0

**Explanation:** Simple scaling normally waits for a cooldown after a scaling activity. Target tracking and step scaling can scale out without waiting for a simple scaling cooldown. The policy type matters.

**References:** [AWS 1](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scaling-cooldowns.html)

---

### Question 2
You need to upgrade one EC2 instance in an ASG without receiving traffic. What should you do?

**Options:**
A. Hibernate the instance
B. Use cooldown timers
C. Put instance in Standby, upgrade, return to InService (correct)
D. Use lifecycle hooks

**Explanation:** Standby detaches from load balancing while retaining in ASG, preventing replacement.

**References:** [AWS 1](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enter-exit-standby.html)

---

## Storage & Data Management

### Question 3
How do you achieve WORM (Write Once Read Many) in S3?

**Options:**
A. Enable versioning
B. Enable S3 Object Lock on the bucket (correct)
C. Use S3 Glacier
D. Configure bucket policy

**Explanation:** Object Lock enforces WORM with retention periods and legal holds. It requires versioning and can be enabled on new or existing buckets.

**References:** [AWS 1](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock-configure.html)

---

### Question 4 <!-- revision: 2 -->
A DELETE request succeeds for an existing key in an unversioned S3 bucket. There are no concurrent writes. What will a subsequent LIST of the same prefix show?

**Options:**

A. Object still appears

B. The deleted key is absent. (correct)

C. May appear or not depending on consistency

D. Object has a delete marker

**Explanation:** S3 provides strong consistency for LIST operations after a successful delete. The deleted key will be absent. Delete markers apply to versioned objects.

**References:** [AWS 1](https://aws.amazon.com/s3/consistency/)

---

## Networking

### Question 5 <!-- revision: 2 -->
Which endpoint type lets resources in a VPC reach S3 and DynamoDB in the same Region without an additional endpoint charge?

**Options:**

A. NAT Gateway

B. VPC Peering

C. Gateway Endpoints (correct)

D. Interface Endpoints

**Explanation:** Gateway endpoints add routes to selected route tables for the supported service. There is no additional charge for the gateway endpoint itself. Normal service charges still apply.

**References:** [AWS 1](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html)

---

### Question 6
Internet-facing ALB requests fail despite healthy targets. What's likely wrong?

**Options:**
A. ALB subnet route table lacks IGW route (correct)
B. Targets in public subnet
C. ALB has no Elastic IP
D. Cross-zone LB disabled

**Explanation:** ALB must be in public subnets with 0.0.0.0/0 → IGW route.

**References:** [AWS 1](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)

---

## Databases

### Question 7 <!-- revision: 2 -->
An RDS for MySQL application can route read-only queries to a different database endpoint and tolerate replication lag. Which option scales SQL reads without adding application-side caching or partitioning the schema?

**Options:**

A. Add Read Replicas (correct)

B. Enable Storage Auto Scaling

C. Use SQS to throttle

D. Use ElastiCache

E. Shard across multiple RDS instances

F. Add a standby to a Multi-AZ DB instance deployment.

**Explanation:** Read replicas can serve read-only SQL separately from the primary. Storage autoscaling adds disk capacity. A Multi-AZ DB instance standby is reserved for failover. Sharding would require changing how the application distributes data.

**References:** [AWS 1](https://docs.aws.amazon.com/AmazonRDS/latest/gettingstartedguide/scaling-ha.html) [AWS 2](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html)

---

### Question 8 <!-- revision: 2 -->
What does the standby in an RDS Multi-AZ DB instance deployment provide?

**Options:**

A. Read scaling

B. Automatic failover for high availability (correct)

C. Cross-region disaster recovery

D. Cost optimization

**Explanation:** The synchronous standby supports automatic failover. It does not serve application reads. A Multi-AZ DB cluster has different read capabilities.

**References:** [AWS 1](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html)

---

## Serverless & Containers

### Question 9 <!-- revision: 2 -->
A Lambda function must create its default CloudWatch Logs group, create a log stream and write log events. Which permissions must its execution role include? (Choose THREE)

**Options:**

A. logs:CreateLogGroup (correct)

B. logs:GetLogEvents

C. logs:CreateLogStream (correct)

D. logs:DescribeLogStreams

E. logs:PutLogEvents (correct)

**Explanation:** CreateLogGroup creates the group, CreateLogStream creates a stream and PutLogEvents writes entries. Reading log events and listing streams are separate operations.

**References:** [AWS 1](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs.html)

---

### Question 10
Which ECS networking mode provides task-level security groups?

**Options:**
A. Host
B. Bridge
C. awsvpc (correct)
D. Default

**Explanation:** awsvpc gives each task its own ENI, enabling task-level security groups.

**References:** [AWS 1](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/security-network.html)

---

## Security

### Question 11
How do you restrict an S3 bucket so that only specific IAM roles can access it, even if other principals in the account have IAM policies that allow S3 access?

**Options:**
A. Bucket policy with an explicit Deny for all principals whose aws:PrincipalArn is not one of the listed roles (correct)
B. Bucket policy that only Allows the listed roles, with no Deny statement
C. IAM identity policies attached to the listed roles that allow S3 access
D. Bucket policy with a Deny statement that uses NotPrincipal to exempt the listed roles

**Explanation:** An explicit Deny overrides any Allow, so a bucket policy that denies every principal except the listed role ARNs (condition on `aws:PrincipalArn`) is what actually restricts access. An Allow-only bucket policy (B) or role policies (C) do not stop other principals whose own IAM policies grant S3 access. AWS recommends the `aws:PrincipalArn` condition instead of `NotPrincipal` with Deny (D), which also denies principals that have a permissions boundary.

**References:** [AWS 1](https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html)

---

### Question 12
CloudFront serves private content from S3. How do you grant access to multiple files?

**Options:**
A. S3 pre-signed URLs
B. CloudFront signed URLs
C. CloudFront signed cookies (correct)
D. CloudFront geo restrictions

**Explanation:** Signed cookies grant access to multiple objects without changing URLs.

**References:** [AWS 1](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-choosing-signed-urls-cookies.html)

---

## Cost Optimization

### Question 13
Which services identify underutilized EC2 instances? (Choose 2)

**Options:**
A. CloudWatch (correct)
B. SNS
C. Trusted Advisor (correct)
D. CloudTrail
E. Config

**Explanation:** CloudWatch metrics and Trusted Advisor checks identify low-utilization instances. AWS Compute Optimizer (not listed) is the purpose-built right-sizing service.

**References:** [AWS 1](https://docs.aws.amazon.com/awssupport/latest/user/get-started-with-aws-trusted-advisor.html)

---

### Question 14
Most cost-effective connectivity for small vendor team to VPC databases?

**Options:**
A. AWS Client VPN (correct)
B. Direct Connect
C. Site-to-Site VPN to VGW
D. Site-to-Site VPN to Transit Gateway

**Explanation:** Client VPN provides user-level auth, pay-as-you-go pricing, minimal setup.

**References:** [AWS 1](https://docs.aws.amazon.com/vpn/latest/clientvpn-user/)

---

## Architecture Patterns

### Question 15 <!-- revision: 2 -->
A team wants a visual state machine to coordinate Lambda tasks, branch on processing results and write metadata to DynamoDB. Which pipeline uses a managed workflow service with these integrations?

**Options:**

A. S3 → Lambda → SQS → DynamoDB

B. S3 → Lambda → SWF → DynamoDB

C. S3 → Lambda → process → DynamoDB

D. S3 → Lambda → Step Functions → DynamoDB (correct)

**Explanation:** Step Functions models tasks and decisions in a state machine. It can invoke Lambda and write to DynamoDB. SQS buffers messages but does not describe a branching workflow.

**References:** [AWS 1](https://docs.aws.amazon.com/step-functions/latest/dg/workflow-studio.html)

---

*Practice these scenarios until you can explain each answer confidently.*

