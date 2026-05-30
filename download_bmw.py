import urllib.request
import json
import base64

# Try to find a repository with bmw glb by querying github
req = urllib.request.Request(
    "https://api.github.com/search/code?q=bmw+extension:glb",
    headers={"User-Agent": "Mozilla/5.0", "Accept": "application/vnd.github.v3+json"}
)
try:
    with urllib.request.urlopen(req) as response:
        data = json.loads(response.read().decode())
        
        for item in data.get("items", []):
            print("Found URL:", item['html_url'])
            # construct raw url
            raw_url = item['html_url'].replace("github.com", "raw.githubusercontent.com").replace("/blob/", "/")
            print("Raw URL:", raw_url)
            
            # Download it to public/bmw.glb
            urllib.request.urlretrieve(raw_url, "public/bmw.glb")
            print("Successfully downloaded to public/bmw.glb")
            exit(0)
except Exception as e:
    print("Error:", e)
    
print("Failed to find or download a BMW model.")
