# Source code is private. This file shows only its types and signatures.

"""Pack an extra area into the web link with the local engine.
Usage: python3 pack_area.py <id> <lat> <lon> <size_m> "<label>" """
import sys, os, json, base64, gzip, concurrent.futures as cf
import server

def get(nm):
    ...
