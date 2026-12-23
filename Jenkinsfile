
pipeline {
    agent any

    tools {
        nodejs 'NodeJS-22'
    }

    environment {
        CI = 'true'
    }

    stages {

        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/rajaprasath21/orange_hrm_playwright.git'
            }
        }

        stage('Verify Node & NPM') {
            steps {
                bat 'node -v'
                bat 'npm -v'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                //bat 'npm run test_qa_ch_uattag'
                bat 'npm run test_qa_ch_api_uattag'
            }
        }
    }

    post {

        always {
            script {

                // Generate Allure HTML Report
                if (fileExists('allure-results')) {

                    def reportStatus = bat(
                        script: 'npm run allure:generate',
                        returnStatus: true
                    )

                    if (reportStatus == 0) {
                        echo 'Allure report generated successfully.'
                    } else {
                        echo 'Allure report generation failed.'
                    }

                    // Publish Allure report in Jenkins
                    allure([
                        results: [[path: 'allure-results']]
                    ])
                }

                // Create ZIP containing available reports
                bat '''
                powershell -NoProfile -ExecutionPolicy Bypass -Command "$paths = @('playwright-report','allure-report','allure-results','test-results') | Where-Object { Test-Path $_ }; if ($paths.Count -gt 0) { Compress-Archive -Path $paths -DestinationPath 'Playwright-Test-Report.zip' -Force }"
                '''

                // Archive reports
                archiveArtifacts(
                    artifacts: 'Playwright-Test-Report.zip, playwright-report/**, allure-report/**, allure-results/**, test-results/**',
                    allowEmptyArchive: true,
                    fingerprint: true
                )
            }
        }

        success {
            emailext(
                to: 'rajaprasath21@gmail.com',
                subject: "SUCCESS: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                mimeType: 'text/html',
                attachmentsPattern: 'Playwright-Test-Report.zip',
                attachLog: true,
                body: """
                <html>
                <body>
                    <h2 style="color:green;">Playwright Execution SUCCESS</h2>

                    <p>Hello Team,</p>
                    <p>All Playwright test cases completed successfully.</p>

                    <p><b>Project:</b> ${env.JOB_NAME}</p>
                    <p><b>Build Number:</b> #${env.BUILD_NUMBER}</p>
                    <p><b>Status:</b> SUCCESS</p>

                    <p><a href="${env.BUILD_URL}">View Jenkins Build</a></p>
                    <p><a href="${env.BUILD_URL}allure/">View Allure Report</a></p>

                    <p>Best Regards,<br/>Automation Team</p>
                </body>
                </html>
                """
            )
        }

        failure {
            emailext(
                to: 'rajaprasath21@gmail.com',
                subject: "FAILED: ${env.JOB_NAME} #${env.BUILD_NUMBER}",
                mimeType: 'text/html',
                attachmentsPattern: 'Playwright-Test-Report.zip',
                attachLog: true,
                body: """
                <html>
                <body>
                    <h2 style="color:red;">Playwright Execution FAILED</h2>

                    <p>Hello Team,</p>
                    <p>Playwright automation execution has failed.</p>

                    <p><b>Project:</b> ${env.JOB_NAME}</p>
                    <p><b>Build Number:</b> #${env.BUILD_NUMBER}</p>
                    <p><b>Status:</b> FAILURE</p>

                    <p><a href="${env.BUILD_URL}">View Jenkins Build</a></p>
                    <p><a href="${env.BUILD_URL}allure/">View Allure Report</a></p>

                    <p>Please check the failed test cases.</p>

                    <p>Best Regards,<br/>Automation Team</p>
                </body>
                </html>
                """
            )
        }
    }
}