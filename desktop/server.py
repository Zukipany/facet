# Source code is private. This file shows only its types and signatures.

"""Facet local engine.

Serves the Facet web UI and fetches open data for any address in Bavaria:
  - address search          Nominatim (OpenStreetMap), max 1 request per second
  - 3D roofs                LDBV Bayern LoD2 CityGML tiles (2 x 2 km), parsed once and cached
  - aerial photos           LDBV Bayern DOP20 (20 cm) and DOP40 WMS, cached as JPEG
  - solar yield             PVGIS 5.3 PVcalc + seriescalc for 49 orientations x 3 weather years, cached per 5 km cell

Usage: python3 server.py [--port 8792] [--open]
Cache folder: ./cache next to this file, or $SOLAR_RECON_CACHE.
"""
import os, re, sys, json, math, gzip, base64, time, threading, uuid, calendar, urllib.request, urllib.parse, socket
import concurrent.futures as cf
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

def utm_to_ll(E, N):
    ...

def ll_to_utm(lat, lon):
    ...

def http_get(url, timeout=120, tries=4):
    ...

def download(url, dest, report=None):
    ...

class Job:

    def __init__(self, title):
        ...

    def say(self, msg, pct=None):
        ...

    def status(self):
        ...

def run_job(job, fn, *args):
    ...

def geocode(q):
    ...

def _poslist(el):
    ...

def _polys(surface):
    ...

def _face(v):
    ...

def _r2(pts):
    ...

def parse_tile(path, report=None):
    ...

def tile_buildings(name, job):
    ...

def pv_get(call, lat, lon, **p):
    ...

def to_local(times, vals, year):
    ...

def pvgis_cell(lat, lon, job):
    ...

def sector_job(job, lat, lon, size, label, demo):
    ...

def _sector_job(job, lat, lon, size, label, demo):
    ...

def image_for(sid, name):
    ...

def prefetch_job(job, q):
    ...

def owner_keys():
    ...

def save_owner_keys(k):
    ...

def g_settings():
    ...

def g_usage():
    ...

def g_save_usage(u):
    ...

def g_purge():
    ...

def g_call(url):
    ...

def g_enrich(d):
    ...

def g_insights(bid, lat, lon, company='default', force=False, cache_only=False):
    ...

def day_weather(lat, lon, date):
    ...

def trees_near_job(job, E0, N0, size):
    """Trees in a box around one building, for areas loaded without trees (over 2 km). Cached per box."""
    ...

def street_photo(lat, lon, facing, token):
    """Nearest Mapillary photo that looks at a facade: camera 6-45 m in front of it, pointing at it. Needs a free Mapillary access token."""
    ...

class H(BaseHTTPRequestHandler):

    def log_message(self, fmt, *a):
        ...

    def send(self, code, body, ctype='application/json', cache=False):
        ...

    def authorised(self):
        ...

    def do_POST(self):
        ...

    def do_GET(self):
        ...

class Server(ThreadingHTTPServer):

    def handle_error(self, request, client_address):
        ...

def main():
    ...
