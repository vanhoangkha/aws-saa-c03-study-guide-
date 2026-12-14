# AWS Fundamentals - Practice Questions

> **DISCLAIMER:** These are **original practice questions** created for educational purposes based on AWS documentation. They are **NOT actual exam questions** from the AWS certification exam.

## Exam-Standard Questions (SAA-C03)

---

### Question 1
A company is deploying a new application on AWS and needs to ensure the highest level of availability and fault tolerance. The application must continue to operate even if an entire data center fails. Which AWS infrastructure component should be used?

A. Deploy across multiple Edge Locations  
B. Deploy across multiple Availability Zones within a single Region  
C. Deploy across multiple Regions  
D. Deploy using AWS Local Zones  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- Availability Zones (AZs) are separate data centers within a Region
- Deploying across multiple AZs protects against data center failure
- This is the standard approach for high availability within a Region
- Option C (multiple Regions) is for disaster recovery, not just data center failure
- Edge Locations are for content delivery, not application hosting
- Local Zones are for ultra-low latency but don't provide the same fault tolerance

**References:** AWS Global Infrastructure, Well-Architected Framework - Reliability Pillar

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html)
</details>

---

### Question 2
A solutions architect needs to design a solution that minimizes latency for users accessing static content globally. Which combination of AWS services should be used?

A. Amazon S3 with Cross-Region Replication  
B. Amazon CloudFront with S3 as the origin  
C. Amazon S3 with Transfer Acceleration  
D. Multiple EC2 instances in different Regions  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- CloudFront is AWS's Content Delivery Network (CDN) with 750+ points of presence globally
- It caches content close to users, minimizing latency
- S3 serves as the origin for static content
- Option A provides redundancy but doesn't optimize latency
- Option C accelerates uploads, not downloads
- Option D is cost-ineffective and complex to manage

**References:** CloudFront, Edge Locations, Global Infrastructure

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html)
</details>

---

### Question 3
According to the AWS Shared Responsibility Model, which of the following is AWS's responsibility?

A. Encryption of data at rest in S3  
B. Patch management of guest operating systems on EC2  
C. Physical security of data centers  
D. Configuration of security groups  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- AWS is responsible for "Security OF the Cloud" - physical infrastructure
- This includes data centers, hardware, and facilities
- Customers are responsible for "Security IN the Cloud"
- Options A, B, and D are all customer responsibilities
- Customers choose whether to encrypt, patch OS, and configure security

**References:** AWS Shared Responsibility Model

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/wellarchitected/latest/framework/shared-responsibility.html)
</details>

---

### Question 4 <!-- revision: 2 -->
A startup deploys a complete web application to a provider-managed platform. The provider maintains the operating system and runtime. The team supplies application code rather than individual event handlers. Which traditional cloud service model applies?

A. Infrastructure as a Service (IaaS)

B. Platform as a Service (PaaS)

C. Software as a Service (SaaS)

D. On-premises hosting

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:** Platform as a Service lets the team deploy applications while the provider operates the platform. Infrastructure as a Service leaves more system management to the customer. Software as a Service supplies a finished application.

**References:** [AWS 1](https://aws.amazon.com/types-of-cloud-computing/)
</details>

---

### Question 5
A company has regulatory requirements to ensure that data stored in AWS does not leave a specific geographic location. How can this be achieved?

A. Enable AWS GuardDuty  
B. Choose the appropriate AWS Region and do not enable cross-region features  
C. Use AWS Organizations with Service Control Policies  
D. Enable AWS CloudTrail  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- Data in an AWS Region stays in that Region unless you explicitly configure otherwise
- No cross-region replication, backups, or data transfer ensures data residency
- GuardDuty is for threat detection, not data residency
- SCPs can enforce policies but the key is choosing the right Region
- CloudTrail is for logging, not data residency
- Primary control: select Region and don't configure cross-region services

**References:** AWS Regions, Data Sovereignty, Compliance

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html)
</details>

---

### Question 6
Which pillar of the AWS Well-Architected Framework focuses on the ability to recover from failures and dynamically acquire computing resources to meet demand?

A. Operational Excellence  
B. Security  
C. Reliability  
D. Performance Efficiency  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- Reliability pillar focuses on recovery from failures and maintaining workload functionality
- Key aspects: fault tolerance, disaster recovery, self-healing
- Operational Excellence focuses on operations and monitoring
- Security focuses on protecting information and systems
- Performance Efficiency focuses on using resources efficiently

**References:** AWS Well-Architected Framework - Reliability Pillar

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/wellarchitected/2024-06-27/framework/rel-dp.html)
</details>

---

### Question 7
A company wants to estimate the cost of running their planned AWS infrastructure before deployment. Which AWS tool should they use?

A. AWS Cost Explorer  
B. AWS Budgets  
C. AWS Pricing Calculator  
D. AWS Cost and Usage Report  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- AWS Pricing Calculator estimates costs for planned architectures
- Cost Explorer analyzes existing/historical costs
- AWS Budgets sets budget alerts
- Cost and Usage Report provides detailed billing data
- For estimation BEFORE deployment, Pricing Calculator is correct

**References:** AWS Pricing Tools, Cost Management

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/pricing-calculator/)
</details>

---

### Question 8
An application requires 15 milliseconds or less of latency for users in a specific metropolitan area. Which AWS infrastructure component should be used?

A. AWS Region  
B. Availability Zone  
C. AWS Local Zone  
D. AWS Wavelength Zone  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- AWS Local Zones bring compute, storage, and database closer to end-users
- Designed for single-digit millisecond latency requirements
- Placed in metropolitan areas for ultra-low latency applications
- Wavelength Zones are for 5G edge computing
- Regular Regions/AZs may not meet ultra-low latency requirements

**References:** AWS Local Zones, Global Infrastructure

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/local-zones/latest/ug/how-local-zones-work.html)
</details>

---

### Question 9 <!-- revision: 2 -->
A company needs to group AWS accounts into organizational units and consolidate their bills. Which service provides these account structures directly?

A. AWS IAM

B. AWS Organizations

C. AWS Control Tower

D. AWS Systems Manager

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:** AWS Organizations groups accounts under a common management account and supports consolidated billing. Control Tower can use these structures to govern a landing zone.

**References:** [AWS 1](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html)
</details>

---

### Question 10
According to the AWS Well-Architected Framework, which design principle is recommended for the Security pillar?

A. Implement a strong identity foundation  
B. Go global in minutes  
C. Stop spending money on data center operations  
D. Implement feedback loops  

<details>
<summary>Show Answer</summary>

**Answer: A**

**Explanation:**
- "Implement a strong identity foundation" is a Security pillar principle
- Includes: least privilege, separation of duties, centralized identity management
- Option B relates to global deployment (general AWS benefit)
- Option C is a cloud advantage, not security principle
- Option D relates to Operational Excellence pillar

**References:** AWS Well-Architected Framework - Security Pillar Design Principles

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/security.html)
</details>

---

### Question 11 <!-- revision: 2 -->
An EC2 instance runs an AWS CLI script that reads objects from one S3 prefix. How should the script authenticate without storing long-term credentials?

A. Use root account credentials

B. Create an IAM user and store credentials in the script

C. Use IAM roles with temporary security credentials

D. Use access keys without secret keys

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:** Attach an IAM role through an instance profile and grant only the required S3 actions. The CLI can obtain temporary role credentials automatically. Storing an IAM user key in the script creates a separate secret to distribute and rotate.

**References:** [AWS 1](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
</details>

---

### Question 12
Which of the following is a benefit of using AWS Regions? (Choose TWO)

A. Reduced latency for users in specific geographic areas  
B. Automatic data replication across all Regions  
C. Compliance with data sovereignty requirements  
D. Lower costs compared to using a single Region  
E. Automatic failover between Regions  

<details>
<summary>Show Answer</summary>

**Answer: A, C**

**Explanation:**
- **A is correct**: Deploying in Regions closer to users reduces latency
- **C is correct**: Regions enable meeting data residency/sovereignty requirements
- B is incorrect: Replication is NOT automatic, must be configured
- D is incorrect: Multiple Regions typically increase costs
- E is incorrect: Failover is NOT automatic, requires architecture design

**References:** AWS Regions, Global Infrastructure Benefits

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html)
</details>

---

### Question 13
A solutions architect needs to design a system that follows the "Design for Failure" principle of the Well-Architected Framework. Which approach should be taken?

A. Use only the largest EC2 instance types to prevent failures  
B. Design the application to handle component failures gracefully  
C. Deploy all resources in a single Availability Zone for simplicity  
D. Rely on AWS Support to handle all failures  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- "Design for Failure" means assuming components will fail and planning accordingly
- Applications should handle failures gracefully with retry logic, health checks, etc.
- Larger instances don't prevent failures
- Single AZ deployment increases failure risk
- You must design for failure, not rely solely on support
- Proper approach: graceful degradation, automatic recovery

**References:** AWS Well-Architected Framework - Reliability Pillar

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/wellarchitected/2024-06-27/framework/rel-dp.html)
</details>

---

### Question 14
Which statement about AWS Edge Locations is correct?

A. Edge Locations are only used for CloudFront content delivery  
B. There are fewer Edge Locations than Regions  
C. Edge Locations can be used for both content delivery and edge computing  
D. Edge Locations are the same as Availability Zones  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- Edge Locations support CloudFront (CDN), Lambda@Edge, and other edge services
- CloudFront has 750+ points of presence vs 39 Regions
- Edge Locations ≠ Availability Zones (different purposes)
- Used for content delivery AND edge computing (Lambda@Edge, CloudFront Functions)

**References:** AWS Global Infrastructure - Edge Locations

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowCloudFrontWorks.html)
</details>

---

### Question 15
A company wants to receive alerts when their monthly AWS costs exceed a threshold. Which service should they use?

A. AWS Cost Explorer  
B. AWS Budgets  
C. AWS Pricing Calculator  
D. AWS Trusted Advisor  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- AWS Budgets allows setting custom cost/usage budgets with alerts
- Can send notifications via SNS when thresholds are exceeded
- Cost Explorer visualizes historical costs but doesn't send alerts
- Pricing Calculator estimates future costs
- Trusted Advisor provides best practice recommendations
- For threshold alerts: AWS Budgets

**References:** AWS Budgets, Cost Management

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-best-practices.html)
</details>

---

### Question 16
According to the AWS Shared Responsibility Model, who is responsible for patching the underlying hypervisor for EC2 instances?

A. Customer  
B. AWS  
C. Both AWS and Customer  
D. Third-party vendors  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- AWS manages the hypervisor layer (security OF the cloud)
- Customers manage guest OS patches (security IN the cloud)
- Hypervisor is infrastructure, AWS's responsibility
- Customer patches OS, applications, data encryption

**References:** AWS Shared Responsibility Model - EC2

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/wellarchitected/latest/framework/shared-responsibility.html)
</details>

---

### Question 17
A company wants to deploy applications closer to 5G mobile users for ultra-low latency. Which AWS service should be used?

A. AWS Local Zones  
B. AWS Wavelength  
C. AWS Outposts  
D. AWS Direct Connect  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- AWS Wavelength embeds compute at 5G network edge
- Provides single-digit millisecond latency to mobile devices
- Local Zones are for metro areas but not 5G-specific
- Outposts is for on-premises AWS infrastructure
- Direct Connect is for dedicated network connection
- For 5G mobile: Wavelength

**References:** AWS Wavelength, Edge Computing

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/wavelength/)
</details>

---

### Question 18 <!-- revision: 2 -->
A team replaces fixed capacity forecasts with automatic scaling based on observed demand. Which Well-Architected pillar includes this design principle?

A. Cost Optimization

B. Performance Efficiency

C. Reliability

D. Operational Excellence

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:** The Reliability pillar recommends monitoring demand and adjusting capacity before saturation causes failures. Scaling can also affect cost, but this question asks which pillar defines the principle.

**References:** [AWS 1](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/design-principles.html)
</details>

---

### Question 19
A company has multiple development teams that need separate AWS accounts for isolation. They want consolidated billing. What should they implement?

A. AWS Control Tower  
B. AWS Organizations with consolidated billing  
C. Multiple IAM users in one account  
D. AWS Resource Groups  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- AWS Organizations provides consolidated billing across multiple accounts
- Each team gets isolated account with separate resources
- Single bill for entire organization
- Control Tower helps set up Organizations but Organizations is the direct answer
- IAM users don't provide account-level isolation
- Resource Groups organize resources, not billing

**References:** AWS Organizations, Consolidated Billing

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html)
</details>

---

### Question 20
What is the primary purpose of Availability Zones within an AWS Region?

A. To provide different pricing tiers  
B. To enable fault tolerance and high availability  
C. To support different AWS services  
D. To reduce data transfer costs  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- Availability Zones are isolated locations within a Region
- Primary purpose: fault tolerance and high availability
- Each AZ has independent power, cooling, networking
- Deploying across AZs protects against single point of failure
- Not for pricing, service availability, or cost reduction
- Core purpose: resilience and availability

**References:** AWS Availability Zones, High Availability Architecture

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html)
</details>

---

### Question 21
A company has 50 AWS accounts and wants to centrally manage billing and apply organization-wide security policies. Which AWS service should they use?

A. AWS IAM  
B. AWS Organizations  
C. AWS Control Tower  
D. AWS Systems Manager  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- **AWS Organizations** is the service for managing multiple AWS accounts
- Provides consolidated billing across all accounts
- Enables Service Control Policies (SCPs) for organization-wide policies
- Can create Organizational Units (OUs) for logical grouping
- Control Tower (C) is built on Organizations but is for automated setup
- IAM (A) is for user/role management within a single account
- Systems Manager (D) is for operations, not multi-account management

**References:** AWS Organizations, Multi-Account Strategy

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html)
</details>

---

### Question 22
A security team wants to prevent all member accounts in their AWS Organization from creating resources in any region except us-east-1 and eu-west-1. How should this be implemented?

A. Create IAM policies in each account restricting regions  
B. Use AWS Config rules to detect non-compliant resources  
C. Create a Service Control Policy (SCP) denying actions in other regions  
D. Use AWS Firewall Manager to block region access  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- **Service Control Policies (SCPs)** provide centralized, preventive controls
- SCPs can restrict which AWS regions can be used
- Applied at the Organization, OU, or account level
- Cannot be overridden by users in member accounts
- IAM policies (A) can be changed by account administrators
- Config rules (B) are detective, not preventive
- Firewall Manager (D) is for security group/WAF rules, not region restrictions

**SCP Example:**
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Deny",
    "Action": "*",
    "Resource": "*",
    "Condition": {
      "StringNotEquals": {
        "aws:RequestedRegion": ["us-east-1", "eu-west-1"]
      }
    }
  }]
}
```

**References:** Service Control Policies, AWS Organizations, Region Restrictions

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)
</details>

---

### Question 23
Which of the following statements about Service Control Policies (SCPs) is TRUE?

A. SCPs grant permissions to users and roles  
B. SCPs affect the management account in an AWS Organization  
C. SCPs define maximum permissions for member accounts  
D. SCPs can only be applied to individual accounts, not OUs  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- **SCPs define maximum permissions** - they act as guardrails
- SCPs do NOT grant permissions (A is wrong)
- They only restrict what is possible
- SCPs do NOT affect the management account (B is wrong)
- SCPs can be applied to Organization root, OUs, or accounts (D is wrong)
- Effective permissions = IAM policy AND SCP

**Key SCP Rules:**
- Don't grant permissions
- Don't affect management account
- Yes: Set maximum permission boundaries
- Yes: Can be applied to OUs
- Yes: Inherited down the hierarchy

**References:** Service Control Policies, Permission Boundaries

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)
</details>

---

### Question 24
A company wants to quickly set up a secure, multi-account AWS environment following best practices with automated account provisioning and pre-configured governance guardrails. Which service should they use?

A. AWS Organizations  
B. AWS Control Tower  
C. AWS CloudFormation StackSets  
D. AWS Service Catalog  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- **AWS Control Tower** provides automated multi-account setup
- Includes Landing Zone (well-architected baseline)
- Pre-configured controls, formerly guardrails (preventive, detective, and proactive)
- Account Factory for automated provisioning
- Built on top of AWS Organizations
- AWS Organizations (A) requires manual setup
- CloudFormation StackSets (C) deploys templates, not governance
- Service Catalog (D) is for self-service IT resources

**Control Tower Features:**
- Automated setup (minutes vs days)
- Pre-built guardrails
- Account Factory
- Compliance dashboard
- Integrated with Organizations, IAM Identity Center, CloudTrail

**When to Use:**
- Quick setup with best practices
- Less AWS expertise required
- Want pre-built governance

**When to Use Organizations Directly:**
- Need maximum flexibility
- Have custom requirements
- Experienced AWS team

**References:** AWS Control Tower, Landing Zone, Multi-Account Governance

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/controltower/latest/controlreference/control-behavior.html)
</details>

---

### Question 25
A company has a centralized networking account and wants to share VPC subnets with multiple application accounts without duplicating VPC infrastructure. Which AWS service enables this?

A. VPC Peering  
B. AWS Transit Gateway  
C. AWS Resource Access Manager (RAM)  
D. AWS PrivateLink  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- **AWS Resource Access Manager (RAM)** allows sharing resources across accounts
- Can share VPC subnets between accounts
- Resources remain in owner account, but accessible to shared accounts
- No need to duplicate VPCs
- VPC Peering (A) connects VPCs but doesn't share subnets
- Transit Gateway (B) connects networks but doesn't share subnets
- PrivateLink (D) is for service-to-VPC connectivity

**Benefits of Subnet Sharing with RAM:**
- Centralized network management
- Reduced VPC sprawl
- Efficient IP address usage
- Simplified network architecture
- Lower operational overhead

**Other Shareable Resources via RAM:**
- VPC Subnets (most common)
- Transit Gateway attachments
- Route 53 Resolver rules
- License Manager configurations
- Aurora DB clusters
- Prefix lists

**References:** AWS Resource Access Manager, VPC Subnet Sharing, Centralized Networking

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/ram/latest/userguide/getting-started-sharing.html)
</details>

---

### Question 26
A company uses AWS Organizations with consolidated billing. They notice they're receiving volume discounts on S3 storage even though no single account uses enough storage to qualify. Why?

A. AWS provides automatic discounts for Organizations  
B. Consolidated billing combines usage across all accounts for volume pricing  
C. The management account gets all the discounts  
D. SCPs enable cost savings automatically  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- **Consolidated billing** combines usage across all accounts
- AWS treats the entire organization as a single billing entity
- Volume discounts apply to combined usage
- Example (AWS Billing docs): 8 TB + 4 TB of data transfer = 12 TB; the 2 TB above the 10 TB tier threshold is billed at the cheaper next-tier rate
- Not automatic discounts (A), just usage aggregation
- All accounts benefit, not just management account (C)
- SCPs are for permissions, not costs (D)

**Consolidated Billing Benefits:**
- Volume discounts across accounts
- Single payment method
- Easier cost tracking
- Cost allocation tags across org
- Reserved Instance sharing

**References:** AWS Organizations, Consolidated Billing, Volume Pricing

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/consolidated-billing.html)
</details>

---

### Question 27
Which AWS Organizations feature allows you to create policies that prevent accounts from leaving the organization?

A. IAM Policy  
B. Service Control Policy (SCP)  
C. Resource Control Policy  
D. Organizational Lock  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- **Service Control Policies (SCPs)** can prevent accounts from leaving
- SCP can deny the `organizations:LeaveOrganization` action
- Applied at Organization or OU level
- Cannot be overridden by member accounts

**Example SCP:**
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Deny",
    "Action": "organizations:LeaveOrganization",
    "Resource": "*"
  }]
}
```

**Other Preventive SCP Use Cases:**
- Prevent deletion of CloudTrail
- Deny public S3 buckets
- Restrict to approved instance types
- Enforce encryption requirements
- Restrict root user actions

**References:** Service Control Policies, Organization Governance

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)
</details>

---

## Summary

**Total Questions**: 27  
**Topics Covered**:
- AWS Global Infrastructure (Regions, AZs, Edge Locations, Local Zones, Wavelength)
- AWS Well-Architected Framework (All 6 pillars)
- Shared Responsibility Model
- AWS Account Management (Organizations, Consolidated Billing)
- **Service Control Policies (SCPs)** - NEW
- **AWS Control Tower** - NEW
- **AWS Resource Access Manager (RAM)** - NEW
- Cost Management Tools (Pricing Calculator, Budgets, Cost Explorer)
- Service Categories and Cloud Models

**Exam Tips**:
1. Understand the difference between Regions, AZs, Edge Locations, Local Zones, and Wavelength
2. Memorize the 6 pillars of Well-Architected Framework
3. Know what AWS vs Customer manages in Shared Responsibility Model
4. **CRITICAL**: Understand SCPs - they DON'T grant permissions, only restrict
5. **CRITICAL**: SCPs do NOT affect the management account
6. Know when to use Control Tower vs manual Organizations setup
7. Understand RAM for VPC subnet sharing (common exam scenario)
8. Consolidated billing enables volume discounts across accounts
9. Understand when to use each cost management tool
10. Know AWS Organizations for multi-account management

**Key Exam Concepts - AWS Organizations:**
- **Management Account**: Cannot be restricted by SCPs, pays all bills
- **Member Accounts**: Subject to SCPs, inherit from OU/Organization
- **Organizational Units (OUs)**: Logical groupings, up to 5 levels deep
- **SCPs**: Maximum permissions, don't grant access, preventive control
- **Consolidated Billing**: Volume discounts, single payment, RI sharing
- **Control Tower**: Automated setup, Landing Zone, controls (guardrails)
- **RAM**: Share resources (especially VPC subnets) across accounts

**Common Exam Scenarios:**
- "Prevent accounts from using services in specific regions" → SCP
- "Centralize billing across 50 accounts" → AWS Organizations
- "Quick multi-account setup with governance" → Control Tower
- "Share VPC subnets across accounts" → RAM
- "Enforce encryption across all accounts" → SCP
- "Get volume discounts across accounts" → Consolidated Billing

**Next Steps**:
- Review incorrect answers
- Study referenced topics in main README
- Practice scenario-based questions
- Take module quiz to reinforce learning
- **FOCUS**: Spend extra time on SCPs - heavily tested.

