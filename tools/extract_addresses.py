# Source code is private. This file shows only its types and signatures.

"""Extract street addresses per building from LoD2 CityGML tiles. Usage: extract_addresses.py out.json tile1.gml [tile2.gml ...]"""
import sys, json
from lxml import etree
