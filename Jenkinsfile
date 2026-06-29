pipeline {
    agent any
    environment {
        IMAGE_NAME = 'demo-static-website'
        CONTAINER_NAME = 'demo-website-container'
        HOST_PORT = '8080'
        CONTAINER_PORT = '80'
    }
    stages {
        stage('Checkout') {
            steps {
                echo 'Pulling source code...'
                checkout scm
            }
        }
        stage('Build Docker Image') {
            steps {
                echo "Building Docker image: ${IMAGE_NAME}"
                sh "docker build -t ${IMAGE_NAME}:latest ."
            }
        }
        stage('Stop Existing Container') {
            steps {
                echo 'Stopping and removing existing container if present...'
                sh """
                    docker stop ${CONTAINER_NAME} || true
                    docker rm ${CONTAINER_NAME} || true
                """
            }
        }
        stage('Run Container') {
            steps {
                echo "Starting container on port ${HOST_PORT}..."
                sh """
                    docker run -d \
                        --name ${CONTAINER_NAME} \
                        -p ${HOST_PORT}:${CONTAINER_PORT} \
                        ${IMAGE_NAME}:latest
                """
            }
        }
        stage('Health Check') {
            steps {
                echo 'Verifying deployment...'
                sh 'sleep 3'
                sh "curl -f http://localhost:${HOST_PORT} || exit 1"
                echo 'Website is live!'
            }
        }
    }
    post {
        success {
            echo "Deployment successful! Access at http://<server-ip>:${HOST_PORT}"
        }
        failure {
            echo 'Deployment failed. Check logs above.'
            sh "docker logs ${CONTAINER_NAME} || true"
        }
        always {
            cleanWs()
        }
    }
}
