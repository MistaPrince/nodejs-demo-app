# nodejs-demo-app
Devops Task 1

Node.js Docker CI/CD Pipeline

A simple Node.js web application demonstrating automated testing, Docker containerization, and continuous integration and continuous deployment (CI/CD) using GitHub Actions and Docker Hub.

Project Overview

This project demonstrates how to automate application testing, Docker image building, and publishing to Docker Hub whenever changes are pushed to the "main" branch.

Technologies Used

- Node.js: JavaScript runtime environment.
- npm: Package manager and test runner.
- Docker: Application containerization.
- Docker Hub: Docker image registry.
- Git & GitHub: Version control and source code management.
- GitHub Actions: CI/CD automation.

CI/CD Pipeline Workflow

The pipeline automatically runs whenever code is pushed to the "main" branch.

1. Test Application

- Checks out the source code.
- Sets up Node.js.
- Installs dependencies.
- Runs automated tests using "npm test".

2. Build and Push Docker Image

This job runs only after the test job succeeds.

- Sets up Docker Buildx.
- Authenticates with Docker Hub using GitHub Secrets.
- Builds the Docker image.
- Pushes the image to Docker Hub using the "latest" tag.

Pipeline sequence:

"Code Push → Test → Build → Push to Docker Hub"

Running the Application Locally

Clone the repository:

git clone https://github.com/mistaprince/nodejs-demo-app.git

Enter the project directory:

cd nodejs-demo-app

Install dependencies:

npm install

Run tests:

npm test

Start the application:

npm start

The application runs on port "3000".

Running with Docker

Pull the published image:

docker pull mistaprince/nodejs-demo-app:latest

Run the container:

docker run -d -p 3000:3000 mistaprince/nodejs-demo-app:latest

Access the application at:

"http://localhost:3000"

GitHub Actions Secrets

The following repository secrets are configured:

- "DOCKERHUB_USERNAME"
- "DOCKERHUB_TOKEN"

These secrets securely authenticate the GitHub Actions workflow with Docker Hub without exposing credentials in the source code.

Project Outcome

Successfully implemented and tested an automated CI/CD pipeline that:

- Runs automated application tests.
- Builds a Docker image after successful testing.
- Publishes the image to Docker Hub.
- Automatically repeats the process when changes are pushed to "main".

A subsequent application update successfully triggered another pipeline execution.

Author

Munachi Patrick Mgbemena

DevOps / DevSecOps Learner

GitHub: https://github.com/mistaprince

Docker Hub: https://hub.docker.com/u/mistaprince
