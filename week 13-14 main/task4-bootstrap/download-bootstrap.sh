#!/bin/sh
# Run this ONCE with internet on, from the task4-bootstrap folder.
cd "$(dirname "$0")/with-bootstrap/vendor" || exit 1
curl -L -o bootstrap-5.3.3.min.css \
  https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css
curl -L -o bootstrap-5.3.3.bundle.min.js \
  https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js
ls -l
