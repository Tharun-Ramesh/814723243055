import requests
import heapq
from datetime import datetime
print("Running file")
API="http://20.207.122.201/evalation-service/notifications"
weights={
    "Placement":3,
    "Result":2,
    "Event":1
}
def fetch_data():
    headers={
        "Authorization":"Bearer test"
    }
    try:
        res=requests.get(API, headers=headers)
        data=res.json()
        return data.get("notification",[])
    except:
        return []
def get_top(data):
    heap=[]
    for item in data:
        ntype=item.get("Type")
        time_str=item.get("TimeStamp")
        if not ntype or not time_str:
            continue
        weight=weights.get(ntype,0)
        try:
            time_val=datetime.strptime(time_str,"%Y-%m-%d %H:%M:%S")
        except:
            continue
        score = (weight, time_val)
        heapq.heappush(heap,(score, item))
        if len(heap)>10:
            heapq.heappop(heap)
    return [x[1] for x in sorted(heap, reverse="True")]
def main():
    data = fetch_data()
    if not data:
        data=[
             {"Type": "Placement", "Message": "Amazon hiring", "Timestamp": "2026-04-22 17:49:42"},
            {"Type": "Result", "Message": "Result declared", "Timestamp": "2026-04-22 17:50:18"},
            {"Type": "Event", "Message": "Tech fest", "Timestamp": "2026-04-22 17:50:06"}
        ]
    top=get_top(data)
    print("Top Notifications:\n")
    for n in top:
        print(n.get("Type"), "-", n.get("Message"))
if __name__ == "__main__":
    main()