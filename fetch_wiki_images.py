import urllib.request
import json

def get_image(title):
    try:
        url = f"https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=original&titles={urllib.parse.quote(title)}"
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        data = json.loads(urllib.request.urlopen(req).read().decode('utf-8'))
        pages = data['query']['pages']
        for page_id in pages:
            return pages[page_id]['original']['source']
    except Exception as e:
        return ""

print("M3:", get_image("BMW_M3"))
print("M4:", get_image("BMW_M4"))
print("M5:", get_image("BMW_M5"))
print("X5:", get_image("BMW_X5"))
print("X7:", get_image("BMW_X7"))
print("iX:", get_image("BMW_iX"))
print("i4:", get_image("BMW_i4"))
print("i8:", get_image("BMW_i8"))
print("Z4:", get_image("BMW_Z4"))
print("Vision Next:", get_image("BMW_Vision_Next_100"))
