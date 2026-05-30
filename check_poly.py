import urllib.request
import json
try:
    req = urllib.request.Request("https://api.polyhaven.com/assets?t=models&c=vehicles")
    with urllib.request.urlopen(req) as response:
        data = json.loads(response.read().decode())
        for k in data.keys():
            print(k)
except Exception as e:
    print(e)
