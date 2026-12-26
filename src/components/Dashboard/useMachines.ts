import { useEffect, useState } from 'react'
import { sizes } from '../HowItWorks/howItWorksData'
import { regions } from '../Regions/regionsData'
import { closestRegions, startTime, storageSizes, systems, type Machine } from './dashboardData'

const storageKey = 'shellter-machines'

function firstMachines(): Machine[] {
  const region = closestRegions[0].id
  return [
    { id: 'first', name: 'OS 1', system: 'windows', size: 'Standard', storage: 128, region, status: 'running' },
    { id: 'second', name: 'OS 2', system: 'linux', size: 'Light', storage: 64, region, status: 'stopped' },
  ]
}

function isMachine(value: unknown): value is Machine {
  if (typeof value !== 'object' || value === null) return false
  const machine = value as Record<keyof Machine, unknown>
  return typeof machine.id === 'string'
    && typeof machine.name === 'string'
    && systems.some(({ id }) => id === machine.system)
    && sizes.some(({ label }) => label === machine.size)
    && storageSizes.some((size) => size === machine.storage)
    && regions.some(({ id }) => id === machine.region)
}

function readMachines(): Machine[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (!Array.isArray(saved)) return firstMachines()
    // A reload during a start loses its timer, so count that start as done.
    return saved.filter(isMachine).map((machine) => ({ ...machine, status: machine.status === 'stopped' ? 'stopped' : 'running' }))
  } catch {
    return firstMachines()
  }
}

/** shortcut: desktops live in this browser and only pretend to start, replace with the real machine API once a backend exists. */
export function useMachines() {
  const [machines, setMachines] = useState(readMachines)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(machines))
    } catch {
      // Storage can be blocked; the dashboard still works until it is closed.
    }
  }, [machines])

  function change(id: string, changes: Partial<Machine>) {
    setMachines((current) => current.map((machine) => machine.id === id ? { ...machine, ...changes } : machine))
  }

  function finishStart(id: string) {
    window.setTimeout(() => {
      setMachines((current) => current.map((machine) => machine.id === id && machine.status === 'starting' ? { ...machine, status: 'running' } : machine))
    }, startTime)
  }

  return {
    machines,
    change,
    start(id: string) {
      change(id, { status: 'starting' })
      finishStart(id)
    },
    stop: (id: string) => change(id, { status: 'stopped' }),
    remove: (id: string) => setMachines((current) => current.filter((machine) => machine.id !== id)),
    /** Adds a desktop, starts it and returns its id. */
    add(details: Pick<Machine, 'system' | 'size' | 'region'>) {
      const id = Date.now().toString(36)
      let number = 1
      while (machines.some(({ name }) => name === `OS ${number}`)) number += 1
      setMachines([...machines, { ...details, id, name: `OS ${number}`, storage: storageSizes[0], status: 'starting' }])
      finishStart(id)
      return id
    },
  }
}
