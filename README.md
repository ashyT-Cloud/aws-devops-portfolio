# Secure AWS DevOps Portfolio

[![CI](https://github.com/ashyT-Cloud/aws-devops-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/ashyT-Cloud/aws-devops-portfolio/actions/workflows/ci.yml)
[![CD](https://github.com/ashyT-Cloud/aws-devops-portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/ashyT-Cloud/aws-devops-portfolio/actions/workflows/deploy.yml)

A live, security-focused DevOps portfolio built with Astro and
deployed on AWS using Terraform, Amazon S3, CloudFront and
GitHub Actions.

## Live Portfolio

**https://d1t3d4nb1f9ae3.cloudfront.net**

## Project Overview

The objective of this project is to build and operate a secure,
cost-conscious portfolio website while demonstrating practical
cloud infrastructure, automation, security and continuous
deployment skills.

The website uses a private S3 origin and CloudFront HTTPS
delivery without requiring a custom domain or application server.

## Architecture

```mermaid
flowchart TD
    U[Visitors] -->|HTTPS| CF[Amazon CloudFront]
    CF -->|Signed requests using OAC| S3[(Private Amazon S3)]

    GH[GitHub Repository] --> CI[GitHub Actions CI/CD]
    CI -->|OIDC| STS[AWS STS]
    STS --> IAM[Restricted IAM Deployment Role]
    IAM -->|Authorized deployment| S3
    IAM -->|Cache invalidation| CF

    TF[Terraform] -. Infrastructure provisioning .-> S3
    TF -. Infrastructure provisioning .-> CF
```

## Technology Stack

| Technology | Purpose |
|---|---|
| Astro | Static website generation |
| TypeScript | Type-safe application development |
| CSS | Responsive frontend design |
| Amazon S3 | Private static content storage |
| CloudFront | CDN, HTTPS and content delivery |
| Origin Access Control | Secure S3 origin access |
| Terraform | Infrastructure as Code |
| GitHub Actions | Continuous integration and deployment |
| AWS IAM and OIDC | Temporary deployment credentials |

## Security Controls

- S3 Block Public Access
- S3 bucket ownership enforcement
- Restricted CloudFront origin access using OAC
- SSE-S3 encryption
- S3 object versioning and lifecycle management
- HTTP-to-HTTPS redirection
- Content Security Policy (CSP)
- HTTP Strict Transport Security (HSTS)
- Clickjacking and MIME-sniffing protection
- Repository and branch-restricted IAM trust policy
- Least-scope deployment permissions
- Temporary AWS credentials through GitHub OIDC
- Terraform AWS account restriction

No permanent AWS access keys are required by the deployment pipeline.

## CI/CD Workflow

```mermaid
flowchart LR
    A[Push to main] --> B[Install dependencies]
    B --> C[Type checking]
    C --> D[Production build]
    D --> E[Build artifact]
    E --> F[OIDC authentication]
    F --> G[Deploy to S3]
    G --> H[CloudFront invalidation]
    H --> I[Production smoke tests]
```

The deployment job runs only after successful build validation.
Static assets are uploaded before HTML pages to reduce deployment
inconsistencies.

## Repository Structure

```text
aws-devops-portfolio/
├── .github/workflows/
│   ├── ci.yml
│   └── deploy.yml
├── infrastructure/
│   ├── functions/
│   │   └── url-rewrite.js
│   ├── bucket-policy.tf
│   ├── cloudfront.tf
│   ├── outputs.tf
│   ├── s3.tf
│   ├── security.tf
│   ├── variables.tf
│   └── versions.tf
├── website/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── styles/
│   ├── astro.config.mjs
│   └── package.json
├── .gitignore
├── .nvmrc
└── README.md
```

## Local Development

Prerequisites:

- Node.js 24
- npm
- Git
- Terraform and AWS CLI for infrastructure operations

```bash
git clone https://github.com/ashyT-Cloud/aws-devops-portfolio.git
cd aws-devops-portfolio

npm --prefix website ci
npm --prefix website run check
npm --prefix website run build
npm --prefix website run dev
```

The development server is available at
http://localhost:4321.

## Infrastructure Management

```bash
terraform -chdir=infrastructure init
terraform -chdir=infrastructure validate
terraform -chdir=infrastructure plan
```

Review the Terraform plan before applying changes.

To reproduce this infrastructure in another AWS account, configure
your own AWS identity, account restriction, OIDC provider and
deployment role.

Terraform state and saved plans must not be committed to GitHub.

## Deployment Configuration

GitHub Actions uses the following repository variables:

- AWS_ROLE_ARN
- AWS_ACCOUNT_ID
- AWS_REGION
- S3_BUCKET
- CLOUDFRONT_DISTRIBUTION_ID
- PORTFOLIO_URL

The account-level OIDC provider and deployment IAM role are
configured separately from the Terraform website infrastructure.

## Production Verification

| Test | Expected result |
|---|---|
| HTTPS homepage | HTTP 200 |
| Project case studies | HTTP 200 |
| HTTP-to-HTTPS redirect | HTTP 301 |
| Direct public S3 access | HTTP 403 |
| Nonexistent CloudFront route | HTTP 404 |
| Resume availability | HTTP 200 |
| Sitemap and robots.txt | HTTP 200 |
| Terraform drift check | No unexpected changes |

## Cost Optimization

- No custom domain purchase required
- No EC2 instances or application servers
- Static content delivered through CloudFront
- Optimized WebP profile photograph
- S3 lifecycle policy for older object versions
- AWS budget notifications

AWS charges remain usage-dependent, and budget alerts do not
automatically stop spending.

## Future Improvements

- Remote Terraform state management
- Automated infrastructure security scanning
- Commit-SHA pinning for GitHub Actions
- Additional production monitoring

## Deployment Evidence

### Portfolio Homepage

![Portfolio homepage](docs/screenshots/portfolio-homepage.png)

### Featured Engineering Projects

![Featured projects](docs/screenshots/featured-projects.png)

### Successful CI/CD Pipeline

![CI/CD pipeline](docs/screenshots/cicd-pipeline-success.png)

### Custom 404 Error Page

![Custom error page](docs/screenshots/custom-404-page.png)

## Author

**Ashish Thakur**

Cloud & DevOps enthusiast focused on AWS, Linux,
infrastructure automation and CI/CD.

- GitHub: https://github.com/ashyT-Cloud
- LinkedIn: https://www.linkedin.com/in/ashish-thakur-132b00214/
- Portfolio: https://d1t3d4nb1f9ae3.cloudfront.net

## License

The original software source code is licensed under MIT.
Personal photographs, resume files, written personal content
and other excluded assets are not covered by this license.

See [LICENSE](LICENSE) for details.
