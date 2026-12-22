## Before we leave

- [ ] Pack a rain shell
- [/] Trace the ridge route
- [x] Reserve the campsite
- [-] Cross the south fork
- [>] Check the ferry schedule
- [?] Is the lookout open?
- [!] Bring a paper map

## Route notes

Follow the **blue markers** to the junction. Take the *upper trail* after the bridge and ==turn back by 3 pm==.

| Stop | Distance | Elevation |
| --- | --- | --- |
| Trailhead | 0 mi | 1,200 ft |
| Lookout | 3.2 mi | 3,400 ft |
| Camp | 5.4 mi | 2,850 ft |

## Trail conditions

> [!info] Morning check
> Use the **north fork** and check the route in `trail.json`.

> [!warning]- If the bridge is closed
> Return to the trailhead.

> The trail climbs through cedars before opening onto the ridge.

### Distance to camp

```js
// Distance in miles
const stops = [0, 3.2, 5.4];
const remaining = stops[2] - stops[1];
console.log("Miles to camp", remaining);
```
