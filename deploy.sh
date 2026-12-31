#!/bin/sh
cd "$(dirname "$0")"
npx -y firebase-tools login && npx -y firebase-tools deploy --only hosting,firestore:rules --project derech-tzadikim-61fd6
