pipeline {
  agent any
  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }
    stage('Install Dependencies') {
      steps {
        sh 'npm install'
      }
    }
    stage('Build Docker Image') {
      steps {
        sh 'docker build -t task-manager-api:latest .'
      }
    }
    stage('Run Container (Test)') {
      steps {
        sh 'docker run -d -p 3000:3000 --name task-app-test task-manager-api:latest'
        sh 'sleep 5'
        sh 'curl -f http://localhost:3000/health'
      }
    }
  }
  post {
    always {
      sh 'docker stop task-app-test || true'
      sh 'docker rm task-app-test || true'
    }
  }
}