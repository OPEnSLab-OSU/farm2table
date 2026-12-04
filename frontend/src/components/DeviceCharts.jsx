
import { useEffect, useState } from 'react'
import Plot from 'react-plotly.js'
import TimelineSelector from './TimelineSelector'

const durations = {
  hour: 60 * 60 * 1000,
  day: 24 * 60 * 60 * 1000,
  week: 7 * 24 * 60 * 60 * 1000,
  month: 30 * 24 * 60 * 60 * 1000
}

export default function DeviceCharts({ stationId }) {
  const [sensors, setSensors] = useState([])
  const [readings, setReadings] = useState([])
  const [timeframe, setTimeframe] = useState('day')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    setSensors([])
    setReadings([])
    setError(null)

    if (!stationId) return

    const controller = new AbortController()

    async function load() {
      setLoading(true)

      try {
        const base = `/api/stations/${encodeURIComponent(stationId)}`

        const [sensorsResponse, rangeResponse] = await Promise.all([
          fetch(`${base}/sensors`, { signal: controller.signal }),
          fetch(`${base}/range`, { signal: controller.signal })
        ])

        if (!sensorsResponse.ok || !rangeResponse.ok) {
          throw new Error('Failed to load station data')
        }

        const sensorList = await sensorsResponse.json()
        const range = await rangeResponse.json()

        if (!range) {
          setSensors(sensorList)
          return
        }

        const earliest = new Date(range.start).getTime()
        const latest = new Date(range.end).getTime()

        const start = timeframe === 'all'
          ? earliest
          : Math.max(earliest, latest - durations[timeframe])

        const end = latest + 1

        if (end - start > 366 * durations.day) {
          throw new Error('Select a timeframe of one year or less.')
        }

        const params = new URLSearchParams({
          start: new Date(start).toISOString(),
          end: new Date(end).toISOString()
        })

        // No sensor filter: retrieve all measurements
        const response = await fetch(
          `${base}/readings?${params}`,
          { signal: controller.signal }
        )

        if (!response.ok) {
          throw new Error('Failed to load historical readings')
        }

        const data = await response.json()

        if (!controller.signal.aborted) {
          setSensors(sensorList)
          setReadings(data.filter(row =>
            row.quality === 'ok' &&
            Number.isFinite(row.value)
          ))
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    load()
    return () => controller.abort()
  }, [stationId, timeframe])

  if (!stationId) return null

  return (
    <section>
      <h2>All Sensor Graphs — {stationId}</h2>

      <TimelineSelector
        value={timeframe}
        onChange={setTimeframe}
      />

      {loading && <p>Loading device graphs...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && sensors.map(sensor => {
        const points = readings.filter(row =>
          row.sensor === sensor.sensor &&
          row.field === sensor.field
        )

        if (points.length === 0) return null

        return (
          <div key={`${sensor.sensor}-${sensor.field}`}>
            <h3>{sensor.sensorName}: {sensor.variable}</h3>

            <Plot
              data={[{
                x: points.map(row => row.timestamp),
                y: points.map(row => row.value),
                type: 'scatter',
                mode: 'lines',
                line: { color: '#2e8b57', width: 2 },
                name: sensor.variable
              }]}
              layout={{
                title: { text: sensor.variable },
                xaxis: {
                  title: { text: 'Time (UTC)' },
                  type: 'date'
                },
                yaxis: {
                  title: {
                    text: sensor.unit || sensor.variable
                  }
                },
                autosize: true
              }}
              config={{
                responsive: true,
                displaylogo: false,
                toImageButtonOptions: {
                  format: 'png',
                  filename: `${stationId}_${sensor.field}_${timeframe}`,
                  height: 600,
                  width: 1200,
                  scale: 2
                }
              }}
              style={{ width: '100%', height: '350px' }}
              useResizeHandler
            />
          </div>
        )
      })}

      {!loading && !error && readings.length === 0 && (
        <p>No historical readings available.</p>
      )}
    </section>
  )
}
