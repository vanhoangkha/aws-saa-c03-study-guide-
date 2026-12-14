# IAM - Practice Questions

> **DISCLAIMER:** These are **original practice questions** created for educational purposes based on AWS documentation. They are **NOT actual exam questions** from the AWS certification exam.

## Exam-Standard Questions (SAA-C03)

---

### Question 1
An application running on Amazon EC2 instances needs to access objects in an Amazon S3 bucket. What is the MOST secure way to grant this access?

A. Create an IAM user with programmatic access and store the access keys on the EC2 instance  
B. Create an IAM role with S3 permissions and attach it to the EC2 instance  
C. Make the S3 bucket public and allow anonymous access  
D. Use the root account credentials on the EC2 instance  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- IAM roles provide temporary security credentials that rotate automatically
- No need to manage or embed long-term credentials
- Most secure and AWS-recommended approach
- Option A: Access keys are long-term credentials, security risk if exposed
- Option C: Violates security best practices
- Option D: Never use root credentials for applications
- **Best Practice**: Always use IAM roles for EC2 instances

**References:** IAM Roles, EC2 Instance Profiles, AWS Security Best Practices

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html)
</details>

---

### Question 2 <!-- revision: 2 -->
External auditors must list and read a set of CloudTrail log files for seven days. They can sign in repeatedly through their own AWS account. How can you enforce a fixed end date without creating IAM users?

A. Create IAM users for auditors and delete them after 7 days

B. Allow auditors to assume a scoped IAM role and enforce the deadline with aws:CurrentTime.

C. Share the root account credentials for 7 days

D. Create an S3 pre-signed URL valid for 7 days

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:** Use a cross-account role with read-only permissions scoped to the log prefix. Limit access with a date condition on the permissions and restrict the trust policy to the auditors. They renew short sessions during the week. A single AssumeRole session cannot last seven days.

**References:** [AWS 1](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html) [AWS 2](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html)
</details>

---

### Question 3 <!-- revision: 2 -->
An IAM role already has S3 access from other policies. For bucket and object operations, it must be explicitly denied access outside production-data, even when another identity policy allows access. Which approach enforces the restriction?

A. Use Allow effect for the specific bucket only

B. Use an explicit Deny with NotResource exceptions for the allowed bucket and its objects.

C. Use both Allow for specific bucket and implicit Deny for others

D. Use resource-based policy on S3 bucket

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:** An explicit deny overrides another policy grant. Scope the deny to the relevant S3 actions and use NotResource to exclude both the permitted bucket ARN and its object ARN pattern. The exception itself grants no access. Test the policy against the specific APIs the role needs.

**References:** [AWS 1](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_examples_s3_deny-except-bucket.html)
</details>

---

### Question 4
A company has a requirement that all IAM users must use Multi-Factor Authentication (MFA) before they can delete any S3 objects. How can this be enforced?

A. Enable MFA Delete on the S3 bucket  
B. Create an IAM policy with a condition requiring MFA  
C. Use AWS Organizations Service Control Policies  
D. Configure S3 bucket policy to require MFA  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- IAM policy condition `aws:MultiFactorAuthPresent` enforces MFA
- Can be applied to specific actions like `s3:DeleteObject`

**Example Policy**:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:DeleteObject",
      "Resource": "arn:aws:s3:::my-bucket/*",
      "Condition": {
        "Bool": {
          "aws:MultiFactorAuthPresent": "true"
        }
      }
    }
  ]
}
```

- Option A: MFA Delete protects versioning but requires bucket owner MFA
- Option C: SCPs can enforce but IAM policy is more direct
- Option D: Can work but IAM policy is standard approach

**References:** IAM Policy Conditions, MFA with IAM Policies

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html)
</details>

---

### Question 5 <!-- revision: 2 -->
An operations team must schedule a Lambda function to start selected development instances at 09:00 and stop them at 17:00 on weekdays in a named local time zone. Which approach handles daylight saving changes without daily policy edits?

A. Use time-based IAM policy conditions

B. Manually attach/detach policies during business hours

C. Use two EventBridge Scheduler cron schedules with the required time zone.

D. Create two separate IAM groups and move users between them

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:** EventBridge Scheduler supports recurring cron expressions evaluated in a specified time zone. Configure separate start and stop schedules. IAM date comparisons use a specific timestamp and do not express a recurring daily window.

**References:** [AWS 1](https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html) [AWS 2](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html)
</details>

---

### Question 6
A company wants to allow users to change their own passwords but nothing else. Which AWS managed policy should be attached?

A. IAMFullAccess  
B. IAMUserChangePassword  
C. IAMReadOnlyAccess  
D. PowerUserAccess  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- `IAMUserChangePassword` is an AWS managed policy for self-service password changes
- Follows principle of least privilege
- Allows users to manage only their own passwords
- Option A: Too permissive, full IAM access
- Option C: Read-only, can't change passwords
- Option D: Full access except IAM, Organizations and account management

**Alternative**: Create custom policy:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "iam:ChangePassword",
        "iam:GetAccountPasswordPolicy"
      ],
      "Resource": "arn:aws:iam::*:user/${aws:username}"
    }
  ]
}
```

**References:** AWS Managed Policies, Self-Service Password Management

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/aws-managed-policy/latest/reference/IAMUserChangePassword.html)
</details>

---

### Question 7 <!-- revision: 2 -->
A company has several AWS Organizations member accounts. It wants to limit the maximum permissions of their IAM users and roles centrally, without granting access. Which solution applies?

A. Create identical IAM policies in each account

B. Use AWS Organizations with Service Control Policies (SCPs)

C. Use IAM roles in each account

D. Share IAM users across accounts

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:** Service control policies set permission limits across member accounts. An SCP cannot grant access. The management account and service-linked roles are outside the scope of these restrictions.

**References:** [AWS 1](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html)
</details>

---

### Question 8
A company uses SAML 2.0 to allow employees to access AWS using their corporate Active Directory credentials. What type of access is this?

A. IAM user access  
B. Root account access  
C. Federated access  
D. Programmatic access  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- Federation allows users to access AWS using existing corporate credentials
- SAML 2.0 is a standard for identity federation
- Users authenticate with corporate IdP (like Active Directory)
- IdP provides temporary AWS credentials via IAM role assumption
- No need to create IAM users for each employee
- **Types of Federation**: SAML 2.0, OpenID Connect, Custom Identity Broker

**Federation Flow**:
1. User authenticates with corporate IdP
2. IdP generates SAML assertion
3. User presents assertion to AWS STS
4. STS returns temporary credentials
5. User accesses AWS with temp credentials

**References:** Identity Federation, SAML 2.0, AWS STS

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp.html)
</details>

---

### Question 9
Which statement about IAM policies is correct?

A. Identity-based policies are attached to resources  
B. Resource-based policies are attached to IAM identities  
C. Identity-based policies define permissions for users, groups, and roles  
D. Resource-based policies cannot specify principals from other accounts  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- **Identity-based policies**: Attached to users, groups, roles (who can do what)
- **Resource-based policies**: Attached to resources like S3, SQS (who can access this resource)
- Option A: Incorrect, identity-based policies attach to identities
- Option B: Incorrect, resource-based policies attach to resources
- Option D: Incorrect, resource-based policies CAN specify cross-account principals

**Examples**:
- Identity-based: IAM user policy, role policy
- Resource-based: S3 bucket policy, KMS key policy, Lambda function policy

**References:** IAM Policy Types, Identity vs Resource-based Policies

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html)
</details>

---

### Question 10
A Lambda function needs to access DynamoDB tables. What is the correct way to grant permissions?

A. Create an IAM user for the Lambda function  
B. Create an IAM execution role for the Lambda function  
C. Add permissions directly to the Lambda function  
D. Use resource-based policy on DynamoDB  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- Lambda execution role defines what the function can access
- Role is assumed by Lambda service when function executes
- Attach policies to role (e.g., AmazonDynamoDBFullAccess or custom policy)
- Option A: Lambda functions cannot use IAM users
- Option C: No such mechanism, must use IAM roles
- Option D: DynamoDB does support resource-based policies (tables, indexes, streams), mainly for cross-account access; for a Lambda function in the same account, the execution role is the standard approach

**Lambda Execution Role Policy Example**:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "dynamodb:PutItem",
        "dynamodb:GetItem",
        "dynamodb:Query"
      ],
      "Resource": "arn:aws:dynamodb:us-east-1:123456789012:table/MyTable"
    }
  ]
}
```

**References:** Lambda Execution Roles, Service Roles

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html)
</details>

---

### Question 11 <!-- revision: 2 -->
A policy statement has an IpAddress condition on aws:SourceIp with the value 203.0.113.0/24. Assuming the context key is present, when does the condition match?

A. When the source IP address belongs to 203.0.113.0/24

B. Denies access from the specified IP range

C. Logs access from the specified IP range

D. Routes traffic through the specified IP range

<details>
<summary>Show Answer</summary>

**Answer: A**

**Explanation:** The condition matches an address in the specified CIDR. The statement effect and other applicable policies determine whether the request is allowed. An IP condition alone does not grant permission.

**References:** [AWS 1](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html)
</details>

---

### Question 12
A company wants to ensure that IAM users cannot create EC2 instances larger than t3.medium. How can this be enforced?

A. Use IAM policy with condition checking instance type  
B. Use AWS Config rules  
C. Use AWS Budgets  
D. Use EC2 instance limits  

<details>
<summary>Show Answer</summary>

**Answer: A**

**Explanation:**
- IAM policy conditions can restrict EC2 instance types
- Condition key: `ec2:InstanceType`

**Policy Example**:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "ec2:RunInstances",
      "Resource": "arn:aws:ec2:*:*:instance/*",
      "Condition": {
        "StringEquals": {
          "ec2:InstanceType": ["t3.micro", "t3.small", "t3.medium"]
        }
      }
    },
    {
      "Effect": "Allow",
      "Action": "ec2:RunInstances",
      "Resource": [
        "arn:aws:ec2:*:*:subnet/*",
        "arn:aws:ec2:*:*:network-interface/*",
        "arn:aws:ec2:*:*:volume/*",
        "arn:aws:ec2:*:*:key-pair/*",
        "arn:aws:ec2:*:*:security-group/*",
        "arn:aws:ec2:*::image/*"
      ]
    }
  ]
}
```

- Option B: Config rules detect compliance, don't prevent actions
- Option C: Budgets monitor costs, don't restrict actions
- Option D: Service limits are for account-wide quotas, not policy-based restrictions

**References:** IAM Policy Conditions, EC2 Instance Type Restrictions

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ExamplePolicies_EC2.html)
</details>

---

### Question 13 <!-- revision: 2 -->
How many IAM user groups can one IAM user belong to at the same time?

A. 5

B. 10

C. 20

D. Unlimited

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:** The IAM quota is 10 groups per user. This is a membership limit for an individual IAM user and is separate from the account quota for groups.

**References:** [AWS 1](https://docs.aws.amazon.com/general/latest/gr/iam-service.html)
</details>

---

### Question 14
A developer accidentally committed AWS access keys to a public GitHub repository. What should be done IMMEDIATELY?

A. Change the password of the IAM user  
B. Delete the GitHub repository  
C. Deactivate and delete the exposed access keys  
D. Enable MFA on the account  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- Exposed credentials must be deactivated/deleted immediately
- Prevents unauthorized access using compromised keys
- Steps: Deactivate keys → Create new keys → Delete old keys → Review CloudTrail
- Option A: Passwords are separate from access keys
- Option B: Deleting repo doesn't help if already cloned/indexed
- Option D: MFA doesn't protect already-exposed keys

**Incident Response Steps**:
1. Deactivate compromised keys immediately
2. Review CloudTrail for unauthorized activity
3. Create new access keys
4. Delete compromised keys
5. Scan code repositories
6. Implement secrets management (AWS Secrets Manager, Parameter Store)

**References:** AWS Security Best Practices, Incident Response

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/securityhub/latest/userguide/exposure-iam-user.html)
</details>

---

### Question 15
Which IAM entity can have both trust policy and permissions policy?

A. IAM User  
B. IAM Group  
C. IAM Role  
D. IAM Policy  

<details>
<summary>Show Answer</summary>

**Answer: C**

**Explanation:**
- **IAM Roles** have two types of policies:
  - **Trust Policy**: Defines who can assume the role (principal)
  - **Permissions Policy**: Defines what the role can do (actions)
- Users and Groups don't have trust policies
- Policies are documents, not entities with other policies

**Trust Policy Example**:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Service": "ec2.amazonaws.com"
      },
      "Action": "sts:AssumeRole"
    }
  ]
}
```

**Permissions Policy Example**:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::my-bucket/*"
    }
  ]
}
```

**References:** IAM Roles, Trust Policies, Role Assumption

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html)
</details>

---

### Question 16
A company needs to provide third-party vendors access to specific S3 buckets without creating IAM users. What is the BEST approach?

A. Share root account credentials  
B. Create cross-account IAM roles with external ID  
C. Make S3 buckets public  
D. Use S3 pre-signed URLs  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- Cross-account roles allow external accounts to access resources
- External ID adds security layer preventing confused deputy problem
- Vendor assumes role from their AWS account
- No need to manage IAM users

**Setup**:
1. Create IAM role in your account
2. Trust policy allows vendor's AWS account
3. Include External ID for security
4. Vendor assumes role using STS AssumeRole

**Trust Policy with External ID**:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "AWS": "arn:aws:iam::VENDOR-ACCOUNT-ID:root"
      },
      "Action": "sts:AssumeRole",
      "Condition": {
        "StringEquals": {
          "sts:ExternalId": "unique-external-id-123"
        }
      }
    }
  ]
}
```

**References:** Cross-Account Access, External ID, Confused Deputy Problem

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies-cross-account-resource-access.html) [AWS 2](https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html)
</details>

---

### Question 17 <!-- revision: 2 -->
An IAM user requests an action. No applicable policy allows it and no policy explicitly denies it. How is this request evaluated?

A. Allow

B. Deny

C. Prompt for approval

D. Log the action

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:** Without an applicable allow, the request is implicitly denied. An explicit deny is different because it overrides a conflicting allow.

**References:** [AWS 1](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_AccessPolicyLanguage_Interplay.html)
</details>

---

### Question 18
A company wants to grant temporary access to S3 objects for unauthenticated users for 1 hour. What should be used?

A. IAM user credentials  
B. S3 pre-signed URLs  
C. S3 bucket policy  
D. IAM role  

<details>
<summary>Show Answer</summary>

**Answer: B**

**Explanation:**
- Pre-signed URLs grant time-limited access to S3 objects
- No AWS credentials needed by end user
- URL contains authentication information
- Expires after specified duration

**Generate Pre-signed URL (AWS CLI)**:
```bash
aws s3 presign s3://my-bucket/object.pdf --expires-in 3600
```

**Use Cases**:
- Temporary download links
- Upload forms for unauthenticated users
- Sharing private content without making public
- Time-limited access to resources

- Option A: Requires creating users, not for temporary/anonymous
- Option C: Bucket policies are not time-limited
- Option D: Roles require authentication

**References:** S3 Pre-signed URLs, Temporary Access

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)
</details>

---

### Question 19
What is the purpose of IAM permissions boundaries?

A. To set maximum permissions an IAM entity can have  
B. To grant additional permissions beyond policies  
C. To replace IAM policies  
D. To encrypt IAM credentials  

<details>
<summary>Show Answer</summary>

**Answer: A**

**Explanation:**
- Permissions boundaries set maximum permissions limit
- Cannot grant more permissions than boundary allows
- Even if identity policy allows, boundary can restrict
- **Use Case**: Delegate permission management safely

**Example Scenario**:
- Set permissions boundary on developers
- Developers can create IAM roles for Lambda
- But those roles cannot exceed boundary permissions
- Prevents privilege escalation

**Effective Permissions** = Identity Policy ∩ Permissions Boundary

```json
// Permissions Boundary
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:*",
        "ec2:*",
        "lambda:*"
      ],
      "Resource": "*"
    }
  ]
}
```

Even if identity policy allows IAM actions, boundary prevents it.

**References:** IAM Permissions Boundaries, Delegated Administration

**AWS reading:** [AWS 1](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html)
</details>

---

### Question 20 <!-- revision: 2 -->
A standalone AWS account has root credentials. Which TWO practices reduce the chance of root account compromise? (Choose TWO)

A. Register MFA for the root user.

B. Reserve root credentials for tasks that require them.

C. Create a root access key for automation.

D. Share the root password with the operations team.

E. Use root for daily billing reviews.

<details>
<summary>Show Answer</summary>

**Answer: A, B**

**Explanation:** Protect root sign-in with MFA and use a separate administrative identity for routine tasks. Avoid long-lived root access keys and shared credentials.

**References:** [AWS 1](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html)
</details>

---

## Summary

**Total Questions**: 20  
**Topics Covered**:
- IAM Roles and Temporary Credentials (STS)
- IAM Policies (Identity-based, Resource-based, Conditions)
- Multi-Factor Authentication (MFA)
- Cross-Account Access and External ID
- Identity Federation (SAML 2.0)
- Service Control Policies (SCPs)
- IAM Best Practices
- Permissions Boundaries
- Pre-signed URLs
- Root Account Security

**Exam Tips**:
1. **Always prefer IAM roles over access keys** for AWS services
2. **Use STS** for temporary credentials
3. **Policy Evaluation**: Explicit Deny > Allow > Implicit Deny
4. **Root account**: Enable MFA, don't use for daily tasks
5. **Federation**: Use existing corporate credentials
6. **Cross-account**: Use roles with external ID for third parties
7. **Permissions boundaries**: Set maximum permissions cap
8. **Groups limit**: User can belong to max 10 groups
9. **Pre-signed URLs**: Temporary access for unauthenticated users
10. **Principle of least privilege**: Grant minimum permissions needed

**Common Exam Scenarios**:
- EC2 accessing S3 → Use IAM role
- Temporary external access → STS with IAM role
- Corporate SSO → SAML 2.0 federation
- Third-party vendor → Cross-account role with External ID
- Time-limited anonymous access → Pre-signed URLs
- Restrict actions → IAM policy conditions
- Multi-account governance → AWS Organizations with SCPs

**Next Steps**:
- Review IAM policy evaluation logic
- Practice writing IAM policies with conditions
- Understand difference between identity-based and resource-based policies
- Study cross-account access patterns
- Review AWS security best practices

