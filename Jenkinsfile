pipeline {
    agent { label 'lab' }

    options {
        timeout(time: 15, unit: 'MINUTES')
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    triggers {
        // Lab ở localhost không nhận được webhook nên hỏi Git khoảng 2 phút một lần
        // pollSCM('H/2 * * * *')

        githubPush()
    }

    stages {
        stage('Node.js') {
            agent {
                docker {
                    image 'node:22-alpine'
                    reuseNode true
                }
            }
            stages {
                stage('Install') {
                    steps { sh 'npm ci' }
                }
                stage('Test') {
                    steps { sh 'npm test' }
                    post {
                        always { junit 'reports/junit.xml' }
                    }
                }
                stage('Build') {
                    steps { sh 'VITE_COMMIT=$(echo $GIT_COMMIT | cut -c1-7) npm run build' }
                }
            }
        }
        stage('Chạy thử') {
            steps {
                sh '''
                    docker build -t sample-react:$BUILD_NUMBER .
                    docker rm -f sample-react || true
                    docker run -d --name sample-react -p 127.0.0.1:8084:80 sample-react:$BUILD_NUMBER
                '''
            }
        }
    }

    post {
        success { echo 'Mở http://localhost:8084 để xem' }
        failure { echo 'Có lỗi: xem stage màu đỏ' }
    }
}
