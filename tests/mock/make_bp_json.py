#!/usr/bin/env python3
"""Turn NSPanel Easy's blueprint into the metadata JSON the mock serves.

Usage: python3 tests/mock/make_bp_json.py ../NSPanel-Easy/nspanel_easy_blueprint.yaml
Then:  python3 -m http.server 8765   (from the repo root)
Open:  http://localhost:8765/tests/mock/index.html
"""
import json, sys
from pathlib import Path
import yaml

class Loader(yaml.SafeLoader):
    pass

def any_tag(loader, suffix, node):
    if isinstance(node, yaml.ScalarNode):
        return loader.construct_scalar(node)
    if isinstance(node, yaml.SequenceNode):
        return loader.construct_sequence(node)
    return loader.construct_mapping(node)

Loader.add_multi_constructor("!", any_tag)
bp = yaml.load(open(sys.argv[1]), Loader=Loader)["blueprint"]
out = Path(__file__).with_name("bp.json")
out.write_text(json.dumps({"name": bp["name"], "domain": "automation", "input": bp["input"]}, default=str))
print("wrote", out)
