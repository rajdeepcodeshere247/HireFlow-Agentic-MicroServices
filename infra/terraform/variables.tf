variable "aws_region" {
  type        = string
  default     = "us-east-1"
  description = "Region of deployment"
}

variable "db_username" {
  type        = string
  default     = "hireflow_admin"
  description = "RDS master username"
}

variable "db_password" {
  type        = string
  sensitive   = true
  description = "RDS master password"
}
