# Source code is private. This file shows only its types and signatures.

"""Build build/solar-recon.html (+ preview.html) from src/app.html, src/app.js and the packed core data."""
import os, shutil
import json, re, unicodedata
import base64

def norm(t):
    ...
