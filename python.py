import json
import random
from datetime import date, timedelta

start = date(2026, 4, 23)
end = date(2026, 12, 17)

dates = []
current = start

while current <= end:
    dates.append({
        "date": current.isoformat(),
        "commits": random.randint(15, 25)
    })
    current += timedelta(days=1)

with open("dates.json", "w") as file:
    json.dump(dates, file, indent=4)

print(f"Generated {len(dates)} date records!")