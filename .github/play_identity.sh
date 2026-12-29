#!/bin/bash
# Once, by the owner, in Google Cloud Shell (shell.cloud.google.com): lets the Release workflow of this repo, and nothing
# else, send Cadence to Google Play. It makes a free Google Cloud project with an account that no key exists for: Google
# trusts a run only when GitHub says that it comes from this repo and from its "google-play" environment, where the
# owner approves each run. It prints one line for tools/play_setup.ps1, which isn't secret.
set -euo pipefail
REPO_ID=1253210909        # this repo's number on GitHub: it survives a rename, and nobody else can get it
P=${1:-cadence-play-$(od -An -N3 -tx1 /dev/urandom | tr -d ' \n')}
gcloud projects create "$P" --name="Cadence Play"
gcloud services enable androidpublisher.googleapis.com cloudresourcemanager.googleapis.com iam.googleapis.com iamcredentials.googleapis.com sts.googleapis.com --project="$P"
N=$(gcloud projects describe "$P" --format="value(projectNumber)")
gcloud iam service-accounts create play-release --display-name="Cadence release" --project="$P"
gcloud iam workload-identity-pools create github --location=global --display-name="GitHub" --project="$P"
gcloud iam workload-identity-pools providers create-oidc gtd-app --location=global --workload-identity-pool=github --project="$P" \
  --issuer-uri="https://token.actions.githubusercontent.com/" \
  --attribute-mapping="google.subject=assertion.sub,attribute.repository_id=assertion.repository_id,attribute.environment=assertion.environment" \
  --attribute-condition="assertion.repository_id == '$REPO_ID' && assertion.environment == 'google-play'"
for i in 1 2 3 4 5 6; do   # a new account can take a moment to be known everywhere
  gcloud iam service-accounts add-iam-policy-binding "play-release@$P.iam.gserviceaccount.com" --project="$P" --role=roles/iam.workloadIdentityUser \
    --member="principalSet://iam.googleapis.com/projects/$N/locations/global/workloadIdentityPools/github/attribute.repository_id/$REPO_ID" > /dev/null && break
  [ $i = 6 ] && exit 1
  sleep 10
done
echo
echo "XONG. Copy this line for the PC:"
echo "$P $N"
