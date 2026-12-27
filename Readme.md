# LuxeRetail – Flash Sale Inventory & Order Microservices

## Project Overview

LuxeRetail is a cloud-based e-commerce application developed to support a global flash sale. The system uses Spring Boot microservices, Docker and AWS.

## Features

- User management
- Product management
- Order management
- Payment management
- Customer notifications
- Load balancing and auto scaling
- Automated CI/CD deployment

## Microservices

- Eureka Server
- API Gateway
- User Service
- Product Service
- Order Service
- Payment Service
- Notification Service

## Technologies Used

- Java 17
- Spring Boot
- Netflix Eureka
- Spring Cloud Gateway
- Maven
- Docker & Docker Compose
- GitHub Actions
- SonarCloud
- Trivy
- Postman

## AWS Services

- Amazon EC2
- Amazon ECR
- Amazon VPC
- Application Load Balancer
- Auto Scaling Group
- IAM
- Security Groups

## How to Run the Project

### 1. Prerequisites

Make sure the following tools are installed:

- Java 17
- Maven
- Git
- Docker
- Docker Compose

### 2. Clone the Repository

```bash
git clone https://github.com/PRASADI0510/luxe-retail-microservices.git
```

```bash
cd luxe-retail-microservices
```

### 3. Configure the Application

Configure the required environment variables and database connection.

### 4. Run the Application

```bash
docker compose up -d
```

### 5. Check Running Containers

```bash
docker compose ps
```

### 6. Access the Application

Local API Gateway:

```text
http://localhost:8080
```

AWS deployment:

```text
http://<ALB-DNS-NAME>
```

Health check:

```text
http://<ALB-DNS-NAME>/actuator/health
```

### 7. Stop the Application

```bash
docker compose down
```

## CI/CD Pipeline

GitHub Actions automates the build, code analysis, security scanning, Docker image publishing and AWS deployment.
