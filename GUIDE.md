# How to run the assignment (keep this file OUT of your repository)

Unzip so that the folder `kit` sits next to your repository folder.

## Setup
1. On GitHub, create a PUBLIC repo `secure-pipeline-assignment-YOURID`, then clone it.
2. In the repo:

    npm init -y
    npm install express
    echo "node_modules/" > .gitignore
    git add . && git commit -m "Initial project" && git branch -M main && git push -u origin main

## Part 1: secrets (Deliverables 1 and 2)

    git checkout -b part1-secrets
    cp -r ../kit/part1/. .
    echo 'module.exports = { AWS_KEY: "AKIAQWB5PDKHX6PYGPAN" };' > config.js
    git add . && git commit -m "Add config and Gitleaks"
    git push -u origin part1-secrets

The key above is made up. Open a PR to main. SCREENSHOT 1: red Gitleaks check.
If GitHub blocks the push itself, follow its link to allow this test value.

    echo 'module.exports = { AWS_KEY: process.env.AWS_KEY };' > config.js
    git add config.js && git commit --amend -m "Read AWS key from environment"
    git push --force

SCREENSHOT 2: green check. Merge the PR.
(A new commit is not enough: the key would stay in the branch history.)

## Part 2: SAST, SCA, IaC (Deliverables 3 and 4)

    git checkout main && git pull
    git checkout -b part2-scans
    cp -r ../kit/part2-vulnerable/. .
    npm install lodash@4.17.15
    git add . && git commit -m "Add scans with vulnerable code"
    git push -u origin part2-scans

Open a PR. SCREENSHOT 3: Semgrep, Trivy hard gate and Checkov all red.

    cp -r ../kit/part2-fixed/. .
    npm install lodash@latest
    git add . && git commit -m "Fix code, dependency and Terraform"
    git push

SCREENSHOT 4: all checks green, including Build and ZAP.

## Optional: disable the merge button
Settings > Branches (or Rules) > protect `main` > require status checks > select the jobs.

## If something goes wrong
- Semgrep job errors before scanning (the action is deprecated): replace the whole `sast` job with

      sast:
        name: Semgrep SAST
        runs-on: ubuntu-latest
        container:
          image: semgrep/semgrep
        steps:
          - uses: actions/checkout@v4
          - run: semgrep scan --config p/security-audit --error

  and tell your instructor why.
- Any other red job after the fix: open its log. New CVEs or scanner rules may have appeared.
