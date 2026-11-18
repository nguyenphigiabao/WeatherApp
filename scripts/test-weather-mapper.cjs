const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
function load(file) {
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  const module = { exports: {} };
  new Function('require', 'module', 'exports', source)(name => name === '@/services/weatherCodeMap' ? load('src/services/weatherCodeMap.tsx') : require(name), module, module.exports);
  return module.exports;
}
process.env.TZ = 'UTC';
const { mapWeatherData: map } = load('src/services/weatherMapper.ts');
const mapWeatherData = (data, name, now = new Date(data.current.time + 'Z')) => map(data, name, now);
const times = Array.from({ length: 72 }, (_, i) => `2026-11-${String(18 + Math.floor(i / 24)).padStart(2, '0')}T${String(i % 24).padStart(2, '0')}:00`);
const data = {
  current: { time: '2026-11-18T13:45', temperature_2m: 22, apparent_temperature: 21, relative_humidity_2m: 70, weather_code: 0, wind_speed_10m: 12, is_day: 1 },
  hourly: { time: times, temperature_2m: times.map(() => 20), weather_code: times.map(() => 63), precipitation_probability: times.map(() => 40), is_day: times.map((_, i) => i % 24 >= 6 && i % 24 < 18 ? 1 : 0) },
  daily: { weather_code: [0, 63], temperature_2m_max: [24, 22], temperature_2m_min: [18, 16], precipitation_probability_max: [40, 80], wind_speed_10m_max: [14, 18], uv_index_max: [3, 2] },
};
const afternoon = mapWeatherData(data, 'London');
assert.deepEqual(afternoon.hourly.slice(0, 4).map(h => h.time), ['Now', '2 PM', '3 PM', '4 PM']);
assert.equal(afternoon.hourly.length, 24);
assert.equal(afternoon.hourly[0].temp, '22');
assert.equal(afternoon.hourly[0].condition, 'sunny');
assert.equal(afternoon.hourly[5].isDay, false);
assert.equal(afternoon.humidity, '70%');
assert.equal(afternoon.tomorrow.rainChance, '80');
assert.equal(afternoon.tomorrow.windSpeed, '18.0');
const midnight = mapWeatherData({ ...data, current: { ...data.current, time: '2026-11-18T23:45', is_day: 0 } }, 'London');
assert.deepEqual(midnight.hourly.slice(0, 3).map(h => h.time), ['Now', '12 AM', '1 AM']);
assert.equal(midnight.isDay, false);
const missing = mapWeatherData({ ...data, current: { ...data.current, relative_humidity_2m: undefined }, hourly: { ...data.hourly, precipitation_probability: undefined }, daily: { ...data.daily, precipitation_probability_max: undefined } }, 'London');
assert.equal(missing.humidity, null);
assert.equal(missing.tomorrow.rainChance, '--');
assert.equal(missing.rainChanceLabel, 'Rain forecast unavailable');
for (const [code, icon] of [[71, 'snow'], [45, 'fog'], [95, 'storm']]) assert.equal(mapWeatherData({ ...data, current: { ...data.current, weather_code: code } }, 'London').conditionIcon, icon);
console.log('Passed: local hourly sequence, midnight rollover, live current slot, day/night, tomorrow metrics, missing data, snow/fog/storm.');

// Keep the API snapshot fixed: only advance the actual device clock.
for (const [time, expected] of [
  ['05:15', ['Now', '6 AM', '7 AM', '8 AM']],
  ['19:15', ['Now', '8 PM', '9 PM', '10 PM']],
  ['23:59', ['Now', '12 AM', '1 AM', '2 AM']],
  ['00:00', ['Now', '1 AM', '2 AM', '3 AM']],
]) {
  const date = time === '00:00' ? '2026-11-19' : '2026-11-18';
  const mapped = mapWeatherData(data, 'London', new Date(date + 'T' + time + ':00Z'));
  assert.deepEqual(mapped.hourly.slice(0, 4).map(h => h.time), expected);
}
assert.equal(mapWeatherData(data, 'London', new Date('2026-11-18T19:15Z')).hourly[0].temp, '20');
process.env.TZ = 'Asia/Ho_Chi_Minh';
assert.deepEqual(mapWeatherData({ ...data, utc_offset_seconds: 0 }, 'London', new Date('2026-11-18T12:15Z')).hourly.slice(0, 3).map(h => h.time), ['Now', '8 PM', '9 PM']);
// A city in UTC+7 must select the same instant, not shift the forecast by seven hours.
process.env.TZ = 'UTC';
assert.deepEqual(mapWeatherData({ ...data, utc_offset_seconds: 25200 }, 'Hanoi', new Date('2026-11-18T12:15Z')).hourly.slice(0, 3).map(h => h.time), ['Now', '1 PM', '2 PM']);
assert.equal(mapWeatherData(data, 'London', new Date('2026-11-25T12:00Z')).hourly.length, 0);
console.log('Passed: device clock at 05h/19h/midnight, stale observation, device/city timezone conversion, expired forecasts.');
