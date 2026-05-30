import urllib.request
import json
import re

def search_unsplash(query):
    # We scrape the html of unsplash search
    url = f"https://unsplash.com/s/photos/{query.replace(' ', '-')}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        html = urllib.request.urlopen(req).read().decode('utf-8')
        # find things like "https://images.unsplash.com/photo-12345..."
        urls = re.findall(r'https://images\.unsplash\.com/photo-[a-zA-Z0-9\-]+', html)
        return list(set(urls))[:3]
    except Exception as e:
        return []

print("M Series:")
print(search_unsplash("bmw m4"))
print("SUV:")
print(search_unsplash("bmw x5"))
print("Electric:")
print(search_unsplash("bmw i4"))
print("Concept:")
print(search_unsplash("bmw concept car"))
