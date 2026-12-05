export default async function* countTests(events) {
  for await (const event of events) {
    if (event.type === 'test:summary' && event.data.file === undefined) {
      yield `Benchmark test counts ${JSON.stringify(event.data.counts)}\n`
    }
  }
}
