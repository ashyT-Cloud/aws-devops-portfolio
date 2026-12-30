terraform {
  required_version = ">= 1.10.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region              = var.aws_region
  allowed_account_ids = ["487054650859"]

  default_tags {
    tags = {
      Project     = "aws-devops-portfolio"
      Environment = "production"
    }
  }
}
