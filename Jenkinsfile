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

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                sh 'npx playwright install --with-deps chromium'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                sh 'npm run test_uat_ch_uattag'
            }
        }

        stage('Generate Allure Report') {
            steps {
                sh 'npm run allure:generate'
            }
        }
    }

    // post {
    //     always {
    //         archiveArtifacts artifacts:
    //             'playwright-report/**, allure-results/**, allure-report/**, test-results/**',
    //             allowEmptyArchive: true

    //         allure([
    //             results: [[path: 'allure-results']]
    //         ])
    //     }

    //     success {
    //         echo 'Playwright execution completed successfully!'
    //     }

    //     failure {
    //         echo 'Playwright execution failed. Check the reports.'
    //     }
    // }
    post {

    always {
        script {
            // Generate Allure report
            if (fileExists('allure-results')) {
                bat 'npm run allure:generate'

                allure([
                    results: [[path: 'allure-results']]
                ])
            }

            // Archive test reports
            archiveArtifacts(
                artifacts: 'Playwright-Test-Report.zip, allure-report/**, playwright-report/**, allure-results/**, test-results/**',
                allowEmptyArchive: true,
                fingerprint: true
            )
        }
    }

    success {
        emailext(
            to: 'rajaprasath21@gmail.com',
            subject: "SUCCESS: ${env.JOB_NAME} #${env.BUILD_NUMBER}",

            body: """
            <html>
            <body>
                <h2 style="color:green;">Playwright Execution SUCCESS</h2>

                <p>Hello Team,</p>

                <p>All Playwright test cases have completed successfully.</p>

                <p><b>Project:</b> ${env.JOB_NAME}</p>
                <p><b>Build Number:</b> #${env.BUILD_NUMBER}</p>
                <p><b>Status:</b> SUCCESS</p>

                <p><a href="${env.BUILD_URL}">View Jenkins Build</a></p>

                <p><a href="${env.BUILD_URL}allure/">View Allure Report</a></p>

                <p>Best Regards,<br/>Automation Team</p>
            </body>
            </html>
            """,

            mimeType: 'text/html',
            attachmentsPattern: 'Playwright-Test-Report.zip',
            attachLog: true
        )
    }

    failure {
        emailext(
            to: 'rajaprasath21@gmail.com',
            subject: "FAILED: ${env.JOB_NAME} #${env.BUILD_NUMBER}",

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

                <p>Please check the failed test cases and take necessary action.</p>

                <p>Best Regards,<br/>Automation Team</p>
            </body>
            </html>
            """,

            mimeType: 'text/html',
            attachmentsPattern: 'Playwright-Test-Report.zip',
            attachLog: true
        )
    }
}

    
}