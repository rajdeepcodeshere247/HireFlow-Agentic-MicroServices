provider "aws" {
  region = var.aws_region
}

# 1. VPC network architecture
resource "aws_vpc" "hireflow_vpc" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_hostnames = true
  tags = {
    Name = "hireflow-production-vpc"
  }
}

# 2. EKS Cluster for Microservices Deployment
resource "aws_eks_cluster" "eks_cluster" {
  name     = "hireflow-eks-cluster"
  role_arn = aws_iam_role.eks_role.arn

  vpc_config {
    subnet_ids = aws_subnet.private_subnets[*].id
  }
}

# 3. Relational RDS PostgreSQL database
resource "aws_db_instance" "postgres_db" {
  allocated_storage    = 50
  engine               = "postgres"
  engine_version       = "15.4"
  instance_class       = "db.r6g.xlarge"
  name                 = "hireflow"
  username             = var.db_username
  password             = var.db_password
  db_subnet_group_name = aws_db_subnet_group.db_subnets.name
  vpc_security_group_ids = [aws_security_group.db_sg.id]
}
