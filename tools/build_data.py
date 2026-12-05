# Source code is private. This file shows only its types and signatures.

"""Pack real data for the Facet page into build/data.js.
Usage: python3 build_data.py <download_dir> <out_dir>
download_dir holds blds.pkl, pvgis/, dl_h25/h25.xlsx, dl_dop/L*.jpg, dl_misc/*.json"""
import sys, json, pickle, base64, gzip, math, datetime as dt, glob, os
import numpy as np, pandas as pd, openpyxl
from utm import utm_to_ll

def enc(v):
    ...

def to_local(times, vals, fill=0.0):
    ...

def topo_arcs(fn, bbox=None, rnd=2):
    ...
