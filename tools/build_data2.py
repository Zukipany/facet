# Source code is private. This file shows only its types and signatures.

"""Pack a large sector for Facet v2.
Usage: python3 build_data2.py <download_dir> <out_dir> <pvgis_subdir> <imagery_dir>
Writes:
  out/core.js            inline core data (PVGIS grid, H25, negative prices, globe lines, sector meta)
  out/data/solar.bin     gzip: PVGIS hourly (49 orientations x 3 years, uint8 W/4) + 2023 temperature
  out/data/buildings.bin gzip: JSON list of buildings (dm coordinates relative to sector centre, chunk index)
  out/tiles/*.jpg        DOP20 tiles per 250 m chunk (+16 m margin), overview and context images
"""
import sys, os, json, pickle, gzip, math, shutil, datetime as dt
import numpy as np, pandas as pd, openpyxl
from utm import utm_to_ll
from collections import Counter

def cen(b):
    ...

def enc(v):
    ...

def to_local(times, vals, fill=0.0):
    ...

def topo_arcs(fn, bbox=None):
    ...
