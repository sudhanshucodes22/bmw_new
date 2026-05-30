import urllib.request

urls = [
    "https://w0.peakpx.com/wallpaper/403/178/HD-wallpaper-bmw-m-sport-car-vehicle.jpg",
    "https://wallpapercave.com/wp/wp12266375.jpg",
    "https://wallpapercave.com/wp/wp6889416.jpg",
    "https://images.hdqwalls.com/download/bmw-m4-competition-2021-4k-5o-1080x1920.jpg",
    "https://images.wallpaperscraft.com/image/single/bmw_car_black_145330_1080x1920.jpg"
]

for url in urls:
    print(f"Executing fetch for: {url}")
    req = urllib.request.Request(
        url,
        data=None, 
        headers={
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
            'Accept': 'image/avif,image/webp,*/*',
            'Accept-Language': 'en-US,en;q=0.5',
            'Referer': 'https://www.google.com/',
            'Sec-Fetch-Dest': 'image',
            'Sec-Fetch-Mode': 'no-cors',
            'Sec-Fetch-Site': 'cross-site'
        }
    )

    try:
        data = urllib.request.urlopen(req, timeout=10).read()
        if len(data) > 50000:
            print(f"SUCCESS with size {len(data)} bytes")
            with open("public/bmw-bg.jpg", "wb") as f:
                f.write(data)
            exit(0)
        else:
            print(f"Downloaded but too small: {len(data)}")
    except Exception as e:
        print(f"Failed: {e}")
