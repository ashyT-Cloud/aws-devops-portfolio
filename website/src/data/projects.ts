export const projects = [
  {
    title: "Autonomous Self-Healing Platform",
    category: "Infrastructure Automation",
    description:
      "An automated incident detection and remediation platform using monitoring, alerts and a custom remediation controller.",
    technologies: [
      "AWS", "Docker", "Prometheus",
      "Grafana", "Terraform"
    ],
    url: "https://github.com/ashyT-Cloud/autonomous-devops-self-healing-platform"
  },
  {
    title: "AWS Production Infrastructure",
    category: "Cloud Infrastructure",
    description:
      "Multi-AZ AWS infrastructure featuring isolated network tiers, load balancing, Auto Scaling and RDS, provisioned with Terraform.",
    technologies: [
      "AWS", "Terraform", "VPC", "ALB", "RDS"
    ],
    url: "https://github.com/ashyT-Cloud/aws-production-infrastructure-terraform"
  },
  {
    title: "FitTrack on Kubernetes",
    category: "Container Orchestration",
    description:
      "Deployment of a three-tier fitness application with Kubernetes workloads, services, configuration and ingress routing.",
    technologies: [
      "Kubernetes", "Docker", "MongoDB", "Nginx"
    ],
    url: "https://github.com/ashyT-Cloud/fittrack-k8s"
  },
  {
    title: "Blue-Green & Canary Deployments",
    category: "Release Engineering",
    description:
      "Implementation of controlled traffic shifting, application version switching and rollback strategies.",
    technologies: [
      "Docker", "Nginx", "Bash", "Python"
    ],
    url: "https://github.com/ashyT-Cloud/deployment-strategy-lab"
  }
];

