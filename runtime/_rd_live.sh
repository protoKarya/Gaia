#!/bin/sh
# Thin mouth. Relay pin lives in protoKarya/amoeba. Do not print the private key.
set -e
curl -fsSL https://raw.githubusercontent.com/protoKarya/amoeba/master/plasmid/relay.sh | sh
