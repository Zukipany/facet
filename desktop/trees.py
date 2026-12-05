# Source code is private. This file shows only its types and signatures.

"""Find trees with their height and crown size from Bavarian open data.

  height above ground = DOM20 surface model (20 cm, aerial images 2024/25) - DGM1 terrain model (1 m)
  keep cells that are green in the colour-infrared photo (DOP20 CIR) and not inside a building (LoD2 roofs)
  tree tops = local height maxima; crown = the canopy cells closest to each top

Returns trees as [E, N, height_m, crown_radius_m] in UTM zone 32. Needs numpy, scipy and Pillow.
"""
import os, io, math, urllib.request
import numpy as np
from PIL import Image
from scipy import ndimage

def _get(url, dest):
    ...

def _cir(E0, N0, size, px):
    ...

def _pip(px, py, poly):
    ...

def detect_trees(E0, N0, size, roof_polys, cache, report=None):
    """roof_polys: list of [[E,N], ...] outlines (roof faces) used to mask out buildings."""
    ...
