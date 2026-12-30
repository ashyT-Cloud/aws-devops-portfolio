output "bucket_name" {
  description = "Private portfolio S3 bucket name"
  value       = aws_s3_bucket.portfolio.id
}

output "bucket_regional_domain_name" {
  description = "S3 origin endpoint for CloudFront"
  value       = aws_s3_bucket.portfolio.bucket_regional_domain_name
}

output "cloudfront_distribution_id" {
  description = "CloudFront distribution ID"
  value       = aws_cloudfront_distribution.portfolio.id
}

output "portfolio_url" {
  description = "Public HTTPS portfolio URL"
  value       = "https://${aws_cloudfront_distribution.portfolio.domain_name}"
}
