Use `forecast()` to check the trail.

```js
// Morning reading
function forecast(temp) {
  const cold = temp < 0;
  return cold ? "Snow" : "Rain";
}

forecast(-4);
```
