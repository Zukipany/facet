# Source code is private. This file shows only its types and signatures.

"""Detect trees for a packed area and write <out>.json as [[x, north, h, r], ...] relative to the area centre.
Usage: python3 pack_trees.py <E0> <N0> <size> <out.json>"""
import sys, os, json, gzip, glob, time
import trees
