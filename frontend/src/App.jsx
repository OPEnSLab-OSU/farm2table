
import { useEffect, useState } from 'react'
import SensorMenu from './components/SensorMenu'
import SensorChart from './components/SensorChart'
import DeviceCharts from './components/DeviceCharts'
import './App.css'
import toothlessGif from './assets/Toothless_dancing.gif'

function App() {
  const [stations, setStations] = useState([])
  const [stationId, setStationId] = useState('')
  const [selectedSensor, setSelectedSensor] = useState(null)
  const [chartView, setChartView] = useState('single')

  // Comparison workspace
  const [compareStationId, setCompareStationId] = useState('')
  const [compareSensors, setCompareSensors] = useState([])
  const [compareSensorIndex, setCompareSensorIndex] = useState('')
  const [comparisonGraphs, setComparisonGraphs] = useState([])
  const [compareLoading, setCompareLoading] = useState(false)
  const [compareError, setCompareError] = useState('')

  // Load station names
  useEffect(() => {
    fetch('/api/stations')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch stations')
        }
        return response.json()
      })
      .then(setStations)
      .catch(console.error)
  }, [])

  // Load available sensors for the comparison station
  useEffect(() => {
    setCompareSensors([])
    setCompareSensorIndex('')
    setCompareError('')

    if (!compareStationId || chartView !== 'compare') {
      setCompareLoading(false)
      return
    }

    const controller = new AbortController()
    setCompareLoading(true)

    fetch(
      `/api/stations/${encodeURIComponent(compareStationId)}/sensors`,
      { signal: controller.signal }
    )
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch sensors')
        }
        return response.json()
      })
      .then(data => {
        if (!controller.signal.aborted) {
          setCompareSensors(data)
        }
      })
      .catch(error => {
        if (error.name !== 'AbortError') {
          setCompareError(error.message)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCompareLoading(false)
        }
      })

    return () => controller.abort()
  }, [compareStationId, chartView])

  function addToComparison() {
    if (!compareStationId || compareSensorIndex === '') return

    const sensor = compareSensors[Number(compareSensorIndex)]
    if (!sensor) return

    const id = JSON.stringify([
      compareStationId,
      sensor.sensor,
      sensor.field
    ])

    setComparisonGraphs(previous => {
      if (previous.some(graph => graph.id === id)) {
        return previous
      }

      return [
        ...previous,
        {
          id,
          stationId: compareStationId,
          sensor: { ...sensor }
        }
      ]
    })

    setCompareSensorIndex('')
  }

  function removeFromComparison(id) {
    setComparisonGraphs(previous =>
      previous.filter(graph => graph.id !== id)
    )
  }

  return (
    <main>
      <h1>Farm2Table</h1>
      <h3>Hello World!</h3>

      <div>
        <img src={toothlessGif} alt="Loading animation" />
      </div>

      <div className="graph-modes" role="group" aria-label="Graph view">
        <button
          type="button"
          className={chartView === 'single' ? 'active' : ''}
          aria-pressed={chartView === 'single'}
          onClick={() => setChartView('single')}
        >
          Single Sensor
        </button>

        <button
          type="button"
          className={chartView === 'device' ? 'active' : ''}
          aria-pressed={chartView === 'device'}
          onClick={() => setChartView('device')}
        >
          All Device Sensors
        </button>

        <button
          type="button"
          className={chartView === 'compare' ? 'active' : ''}
          aria-pressed={chartView === 'compare'}
          onClick={() => setChartView('compare')}
        >
          Compare Graphs ({comparisonGraphs.length})
        </button>
      </div>

      {chartView !== 'compare' && (
        <section>
          <label htmlFor="station-select">
            Select Station:
          </label>

          <select
            id="station-select"
            value={stationId}
            onChange={event => {
              setStationId(event.target.value)
              setSelectedSensor(null)
            }}
          >
            <option value="">Select a station</option>

            {stations.map(station => (
              <option key={station} value={station}>
                {station}
              </option>
            ))}
          </select>

          {chartView === 'single' && (
            <>
              <SensorMenu
                stationId={stationId}
                onSensorSelect={setSelectedSensor}
              />

              {selectedSensor && (
                <div>
                  <h3>Selected Sensor</h3>
                  <p>{selectedSensor.sensorName}</p>
                  <p>Measurement: {selectedSensor.variable}</p>
                  <p>
                    Latest value: {selectedSensor.lastValue ?? 'N/A'}
                  </p>

                  <SensorChart
                    stationId={stationId}
                    selectedSensor={selectedSensor}
                  />
                </div>
              )}
            </>
          )}

          {chartView === 'device' && stationId && (
            <DeviceCharts stationId={stationId} />
          )}
        </section>
      )}

      {chartView === 'compare' && (
        <section className="compare-workspace">
          <div className="compare-heading">
            <div>
              <h2>Compare Graphs</h2>
              <p>
                Select sensors from any station to compare side by side.
              </p>
            </div>

            <span>{comparisonGraphs.length} graphs</span>
          </div>

          <div className="compare-picker">
            <h3>Add a graph</h3>

            <div className="compare-picker-row">
              <label>
                Station
                <select
                  value={compareStationId}
                  onChange={event =>
                    setCompareStationId(event.target.value)
                  }
                >
                  <option value="">Select a station</option>

                  {stations.map(station => (
                    <option key={station} value={station}>
                      {station}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Sensor Measurement
                <select
                  value={compareSensorIndex}
                  onChange={event =>
                    setCompareSensorIndex(event.target.value)
                  }
                  disabled={
                    !compareStationId ||
                    compareLoading ||
                    compareSensors.length === 0
                  }
                >
                  <option value="">
                    {compareLoading
                      ? 'Loading sensors...'
                      : 'Select a measurement'}
                  </option>

                  {compareSensors.map((sensor, index) => (
                    <option
                      key={`${sensor.sensor}-${sensor.field}-${index}`}
                      value={String(index)}
                    >
                      {sensor.sensorName || sensor.sensor}
                      {' — '}
                      {sensor.variable}
                      {sensor.unit ? ` (${sensor.unit})` : ''}
                    </option>
                  ))}
                </select>
              </label>

              <button
                onClick={addToComparison}
                disabled={
                  !compareStationId ||
                  compareSensorIndex === '' ||
                  compareLoading
                }
              >
                + Add Graph
              </button>
            </div>

            {compareError && (
              <p role="alert">{compareError}</p>
            )}
          </div>

          {comparisonGraphs.length === 0 ? (
            <p>
              No graphs added yet. Select a station and sensor above.
            </p>
          ) : (
            <div className="compare-grid">
              {comparisonGraphs.map(graph => (
                <div className="compare-card" key={graph.id}>
                  <div className="compare-card-header">
                    <div>
                      <h3>{graph.sensor.variable}</h3>
                      <p>
                        {graph.stationId}
                        {' — '}
                        {graph.sensor.sensorName || graph.sensor.sensor}
                      </p>
                    </div>

                    <button
                      onClick={() => removeFromComparison(graph.id)}
                    >
                      Remove
                    </button>
                  </div>

                  <SensorChart
                    stationId={graph.stationId}
                    selectedSensor={graph.sensor}
                  />
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  )
}

export default App
