#!/bin/sh
# Copy the built site (dist/) and static files into the site repo. Usage: ./publish.sh ../wisecrest-site
set -e
R=${1:-../wisecrest-site}
rm -rf "$R/assets" "$R/calculators" "$R/learn" "$R/for"
cp -r dist/. "$R/"
cp static/* "$R/"
