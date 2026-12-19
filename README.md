# Cloud Project Dashboard

React frontend with Vitest unit tests, a production Dockerfile, and a declarative Jenkins pipeline.

## Before first commit

1. Change `CHANGE_ME` in Jenkinsfile to your exact Docker Hub username (lowercase).
2. Run `npm install` using Node 26 to generate `package-lock.json`; commit the lockfile. Both the Dockerfile and Jenkinsfile use `npm ci` and require it.
3. Run `npm run test:ci`, `npm run build`, and `docker build -t YOUR_DOCKERHUB_USERNAME/devops-frontend:latest .`.
4. Add a Jenkins Username/Password credential with ID `dockerhub-creds`; username is Docker ID and password is a Docker Hub access token.
5. Configure a Pipeline job with `Pipeline script from SCM`, Git HTTPS repository URL, branch `*/main`, script path `Jenkinsfile`. The Jenkinsfile polls SCM every ~2 minutes.

The `src/App.jsx` release label can be changed from `v1` to `v2` in the second commit to prove redeployment. Update `src/status.test.js` only if you change the tested `src/status.js` function.
