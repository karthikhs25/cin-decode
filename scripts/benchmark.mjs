import { performance } from 'node:perf_hooks'
import { processBatch } from '../src/core/processBatch.ts'
import { toCSV } from '../src/utils/exportCSV.ts'
import { cpus } from 'node:os'
import process from 'node:process'
import console from 'node:console'

console.log(process.version, process.platform, cpus()[0]?.model)
function fixtures(size) {
  return Array.from({ length: size }, (_, i) => {
    const suffix = String(i).padStart(6, '0')
    return [
      `U01100KA2020PTC${suffix}`,
      'AAA-0001',
      `U72900XX2020PTC${suffix}`,
      'AAA1234',
      `U12345MH2022PLC${suffix}`,
    ][i % 5]
  }).join('\n')
}
await processBatch(fixtures(2000))
for (const n of [1, 100, 1000, 10000, 50000]) {
  const input = fixtures(n)
  const parse = [],
    csv = []
  for (let i = 0; i < 5; i++) {
    const start = performance.now()
    const rows = await processBatch(input)
    const middle = performance.now()
    const result = toCSV(rows)
    const end = performance.now()
    if (rows.length !== n || !result) throw new Error('Incomplete benchmark')
    parse.push(middle - start)
    csv.push(end - middle)
  }
  const median = (values) => values.sort((a, b) => a - b)[2].toFixed(3)
  console.log(n, 'rows | validate', median(parse), 'ms | CSV', median(csv), 'ms')
}
