import { seedData } from './seed.js'

const DB_KEY = 'academy_db_v1'
const DB_VERSION = 1

const read = () => {
  try {
    const raw = localStorage.getItem(DB_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

const write = (data) => {
  localStorage.setItem(DB_KEY, JSON.stringify(data))
}

export const initDatabase = () => {
  const existing = read()
  if (!existing || existing.__version !== DB_VERSION) {
    const fresh = seedData()
    fresh.__version = DB_VERSION
    write(fresh)
  }
}

const safeGet = () => {
  let db = read()
  if (!db) {
    initDatabase()
    db = read()
  }
  return db
}

/**
 * Generic collection API:
 *   db.all(name) -> array
 *   db.find(name, id) -> item
 *   db.where(name, predicate) -> array
 *   db.insert(name, item) -> item
 *   db.update(name, id, patch) -> item
 *   db.remove(name, id) -> boolean
 *   db.setCollection(name, arr) -> arr
 */
export const db = {
  raw: () => safeGet(),
  all(name) {
    const data = safeGet()
    return [...(data[name] || [])]
  },
  find(name, id) {
    const arr = safeGet()[name] || []
    return arr.find((x) => x.id === id) || null
  },
  where(name, predicate) {
    const arr = safeGet()[name] || []
    return arr.filter(predicate)
  },
  insert(name, item) {
    const data = safeGet()
    data[name] = data[name] || []
    data[name].push(item)
    write(data)
    return item
  },
  update(name, id, patch) {
    const data = safeGet()
    const arr = data[name] || []
    const idx = arr.findIndex((x) => x.id === id)
    if (idx === -1) return null
    arr[idx] = { ...arr[idx], ...patch, updatedAt: new Date().toISOString() }
    data[name] = arr
    write(data)
    return arr[idx]
  },
  remove(name, id) {
    const data = safeGet()
    const arr = data[name] || []
    const next = arr.filter((x) => x.id !== id)
    data[name] = next
    write(data)
    return arr.length !== next.length
  },
  setCollection(name, arr) {
    const data = safeGet()
    data[name] = arr
    write(data)
    return arr
  },
  setting(key, value) {
    const data = safeGet()
    data.settings = data.settings || {}
    if (value === undefined) return data.settings[key]
    data.settings[key] = value
    write(data)
    return value
  },
  reset() {
    localStorage.removeItem(DB_KEY)
    initDatabase()
  }
}
