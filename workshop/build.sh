#!/bin/sh
# Makes every figure of the book again from its source, into figures/. Node 22 or later, and nothing to install.
set -e
cd "$(dirname "$0")/.."
node workshop/book/figures/build.mjs
node workshop/figkit/make.mjs workshop/book/figures/own/eu-47-slide.js figures
node workshop/figkit/make.mjs workshop/book/figures/own/eu-map.js figures workshop/book/figures/own/links.js
