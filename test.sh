#!/bin/bash

echo "Running CI Tests..."

if [ -f "index.html" ] && [ -f "style.css" ] && [ -f "script.js" ]
then
    echo "PASS"
else
    echo "FAIL"
    exit 1
fi
