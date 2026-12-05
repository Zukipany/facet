# Source code is private. This file shows only its types and signatures.

"""Draw the Facet app icon (1024 px).

An isometric house whose sunny roof side carries solar panels, the sun on its dotted daily path above it,
and the house's soft shadow on a faint 3D-map grid: the app's idea in one picture (sun simulation on real roofs).
Drawn at 2048 px and scaled down for smooth edges.
Usage: python3 make_icon.py out.png
"""
import sys, math
from PIL import Image, ImageDraw, ImageFilter

def lerp(a, b, t):
    ...

def gradient(stops):
    """Vertical gradient image from [(t, rgb), ...]."""
    ...

def iso(x, y, z, cx, cy):
    ...

def main(out):
    ...
