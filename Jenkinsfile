pipeline {
  agent any
  options { disableConcurrentBuilds() }
  triggers { pollSCM('H/2 * * * *') }
  environment {
    IMAGE = 'huzaifa7869/devops-frontend'
  }
  stages {
    stage('Checkout') {
      steps { checkout scm }
    }
    stage('Test') {
      steps {
        sh '''docker run --rm --user "$(id -u):$(id -g)" -v "$PWD:/app" -w /app -e npm_config_cache=/tmp/npm-cache node:26-alpine sh -c 'npm ci && npm run test:ci' '''
      }
      post {
        always { junit testResults: 'test-results/junit.xml', allowEmptyResults: true }
      }
    }
    stage('Build') {
      steps { sh 'docker build -t "$IMAGE:latest" .' }
    }
    stage('Push') {
      steps {
        script {
          docker.withRegistry('https://index.docker.io/v1/', 'dockerhub-creds') {
            sh 'docker push "$IMAGE:latest"'
          }
        }
      }
    }
    stage('Deploy') {
      steps {
        sh '''docker rm -f frontend-live || true
docker run -d --name frontend-live -p 8085:80 "$IMAGE:latest"
curl --retry 10 --retry-delay 2 --retry-all-errors --fail http://127.0.0.1:8085/'''
      }
    }
  }
}
