export const projects = [

  {
    slug: "secure-aws-portfolio",
    title: "Secure AWS Portfolio & CI/CD Platform",
    category: "Cloud Security & DevOps",

    description:
      "A live portfolio deployed on AWS using private S3 storage, CloudFront OAC, Terraform and automated GitHub Actions deployment with OIDC authentication.",

    technologies: [
      "AWS", "S3", "CloudFront", "Terraform",
      "GitHub Actions", "IAM", "OIDC", "Astro"
    ],

    url: "https://github.com/ashyT-Cloud/aws-devops-portfolio",

    objective:
      "Design and operate a secure, cost-conscious portfolio website without purchasing a custom domain or maintaining application servers.",

    architecture: [
      "Visitors",
      "CloudFront — HTTPS & OAC",
      "Private S3 Origin"
    ],

    implementation: [
      "Provisioned AWS infrastructure using Terraform.",
      "Restricted public S3 access through Origin Access Control and bucket policies.",
      "Implemented HTTPS redirection, HSTS and browser security headers.",
      "Configured CloudFront Functions for clean URL routing.",
      "Built automated CI/CD pipelines using GitHub Actions.",
      "Implemented OIDC authentication without permanent AWS credentials in GitHub.",
      "Configured scoped IAM permissions and automated production smoke tests."
    ],

    verification: [
      "Verified successful HTTPS responses.",
      "Confirmed HTTP-to-HTTPS redirection.",
      "Verified direct public S3 access returns 403 Forbidden.",
      "Confirmed AES256 encryption and S3 object versioning.",
      "Validated automated deployment and CloudFront cache invalidation.",
      "Successfully executed production smoke tests."
    ]
  },

  {
    slug: "autonomous-self-healing-platform",
    title: "Autonomous Self-Healing Platform",
    category: "Infrastructure Automation",
    description:
      "Automated incident detection and remediation using monitoring, alerts and a custom remediation controller.",
    technologies: [
      "AWS", "Docker", "Prometheus",
      "Grafana", "Terraform"
    ],
    url: "https://github.com/ashyT-Cloud/autonomous-devops-self-healing-platform",

    objective:
      "Build a platform capable of detecting application failures and triggering automated remediation.",

    architecture: [
      "Application",
      "Prometheus",
      "Alertmanager",
      "Remediation Controller"
    ],

    implementation: [
      "Provisioned AWS networking through Terraform.",
      "Containerized the application and remediation controller.",
      "Configured monitoring and webhook-based alert handling.",
      "Implemented remediation cooldowns and Grafana dashboards."
    ],

    verification: [
      "Verified application health endpoints.",
      "Validated Prometheus readiness and monitoring targets.",
      "Tested failure detection and automated remediation."
    ]
  },

  {
    slug: "aws-production-infrastructure",
    title: "AWS Production Infrastructure",
    category: "Cloud Infrastructure",
    description:
      "Multi-AZ AWS infrastructure provisioned with Terraform, featuring isolated networking tiers, load balancing and Auto Scaling.",
    technologies: [
      "AWS", "Terraform", "VPC", "ALB", "RDS"
    ],
    url: "https://github.com/ashyT-Cloud/aws-production-infrastructure-terraform",

    objective:
      "Implement a production-style cloud infrastructure with reusable configuration and network isolation.",

    architecture: [
      "Application Load Balancer",
      "Auto Scaling Group",
      "Application Instances",
      "Private RDS Database"
    ],

    implementation: [
      "Designed separate development and production VPCs.",
      "Created public, application and database subnets.",
      "Configured load balancing and Auto Scaling.",
      "Implemented VPC peering and Terraform remote state."
    ],

    verification: [
      "Verified provisioned infrastructure and Terraform outputs.",
      "Tested load balancer connectivity.",
      "Validated application and database networking."
    ]
  },

  {
    slug: "fittrack-kubernetes",
    title: "FitTrack on Kubernetes",
    category: "Container Orchestration",
    description:
      "Deployment of a three-tier fitness application with Kubernetes workloads, services and ingress.",
    technologies: [
      "Kubernetes", "Docker", "MongoDB", "Nginx"
    ],
    url: "https://github.com/ashyT-Cloud/fittrack-k8s",

    objective:
      "Deploy a containerized three-tier application to a Kubernetes environment.",

    architecture: [
      "Ingress",
      "Frontend Service",
      "Backend Service",
      "MongoDB"
    ],

    implementation: [
      "Created a local Kubernetes cluster using kind.",
      "Deployed frontend, backend and database workloads.",
      "Configured Kubernetes Services and Ingress.",
      "Managed application configuration using ConfigMaps and Secrets."
    ],

    verification: [
      "Checked Kubernetes workload status.",
      "Verified backend connectivity to MongoDB.",
      "Reviewed application logs for successful startup."
    ]
  },

  {
    slug: "deployment-strategies",
    title: "Blue-Green & Canary Deployments",
    category: "Release Engineering",
    description:
      "Controlled traffic shifting, application version switching and rollback strategies.",
    technologies: [
      "Docker", "Nginx", "Bash", "Python"
    ],
    url: "https://github.com/ashyT-Cloud/deployment-strategy-lab",

    objective:
      "Explore deployment strategies that reduce application disruption during releases.",

    architecture: [
      "Client Requests",
      "Nginx Proxy",
      "Blue / Green Applications"
    ],

    implementation: [
      "Containerized different application versions.",
      "Configured Nginx upstream routing.",
      "Automated blue-green deployment using Bash.",
      "Implemented percentage-based canary traffic shifting."
    ],

    verification: [
      "Verified application version responses.",
      "Tested traffic switching between application versions.",
      "Validated rollback behavior."
    ]
  }
];

