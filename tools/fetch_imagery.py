# Source code is private. This file shows only its types and signatures.

"""Fetch DOP20 (20 cm) tiles per 250 m chunk plus overview/context images from the Bavarian open WMS.
Usage: python3 fetch_imagery.py <out_dir> <E0> <N0> <size_m> <chunk_m>"""
import sys, io, os, urllib.request, concurrent.futures as cf
from PIL import Image

def wms(layer, bbox, px, svc='dop20'):
    ...

def save(data, fn, q):
    ...

def run(j):
    ...
