pipeline {
    agent any

    environment {
        IMAGE_NAME = "demo-static-website"
        CONTAINER_NAME = "demo-website-container"
        HOST_PORT = "8081"
        CONTAINER_PORT = "80"
    }

    stages {

        stage('Checkout Source Code') {
            steps {
                echo 'Cloning GitHub Repository...'
                git branch: 'master',
                    url: 'https://github.com/uzmanaaz2024/jenkins-project-2.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building Docker Image...'
                sh """
                    docker build -t ${IMAGE_NAME}:latest .
                """
            }
        }

        stage('Stop Existing Container') {
            steps {
                echo 'Stopping old container if it exists...'
                sh """
                    docker stop ${CONTAINER_NAME} || true
                    docker rm ${CONTAINER_NAME} || true
                """
            }
        }

        stage('Run Docker Container') {
            steps {
                echo 'Starting Docker Container...'
                sh """
                    docker run -d \
                    --name ${CONTAINER_NAME} \
                    -p ${HOST_PORT}:${CONTAINER_PORT} \
                    --restart unless-stopped \
                    ${IMAGE_NAME}:latest
                """
            }
        }

        stage('Health Check') {
            steps {
                echo 'Waiting for application to start...'
                sh 'sleep 5'

                echo 'Checking application...'
                sh """
                    curl -f http://localhost:${HOST_PORT}
                """
            }
        }
    }

    post {

        success {
            echo '========================================='
            echo 'Deployment Successful!'
            echo "Website URL: http://13.206.69.239:${HOST_PORT}"
            echo '========================================='
        }

        failure {
            echo 'Deployment Failed!'

            sh """
                echo "===== Docker Containers ====="
                docker ps -a || true

                echo "===== Docker Images ====="
                docker images || true

                echo "===== Docker Logs ====="
                docker logs ${CONTAINER_NAME} || true
            """
        }

        always {
            cleanWs()
        }
    }
}
