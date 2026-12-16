pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'FreshMart source code is ready'
            }
        }

        stage('Build Backend') {
            steps {
                sh 'docker build -t freshmart-backend ./backend'
            }
        }

        stage('SAST Security Scan') {
            steps {
                sh 'docker run --rm --entrypoint bandit freshmart-backend -r /app -x /app/tests'
            }
        }

        stage('Automated Tests') {
            steps {
                sh 'docker run --rm --entrypoint python freshmart-backend -m unittest discover -s tests -v'
            }
        }

        stage('Build Frontend') {
            steps {
                sh 'docker build -t freshmart-frontend ./frontend'
            }
        }

        stage('Verify Images') {
            steps {
                sh 'docker image inspect freshmart-backend'
                sh 'docker image inspect freshmart-frontend'
            }
        }
    }

    post {
        success {
            echo 'FreshMart pipeline completed successfully!'
        }
        failure {
            echo 'FreshMart pipeline failed. Check the console output.'
        }
    }
}
