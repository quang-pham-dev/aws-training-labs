terraform {
  required_version = ">= 1.6.0"
}

# Bounded comparison only. It is intentionally not a production-equivalent
# implementation of the CDK stack and has no provider credentials or backend.
variable "environment" {
  type    = string
  default = "dev"
}

locals {
  training_region = "ap-southeast-1"
  name            = "erp-${var.environment}"
}

output "reference" {
  value = {
    name   = local.name
    region = local.training_region
    mode   = "plan-only-comparison"
  }
}
