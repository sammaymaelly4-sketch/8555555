import { useState, useMemo } from 'react'
import { getPorId } from '../lib/catalog'

export function useCart() {
  const [items, setItems] = useState({}) // { prodId: qty }

  const add = (prodId) => setItems(prev => ({ ...prev, [prodId]: (prev[prodId] || 0) + 1 }))
  const remove = (prodId) => setItems(prev => {
    const n = (prev[prodId] || 0) - 1
    if (n <= 0) { const s = { ...prev }; delete s[prodId]; return s }
    return { ...prev, [prodId]: n }
  })
  const set = (prodId, qty) => {
    if (qty <= 0) { setItems(prev => { const s = { ...prev }; delete s[prodId]; return s }) }
    else setItems(prev => ({ ...prev, [prodId]: qty }))
  }
  const clear = () => setItems({})

  const { totalQty, totalPrice, cartItems } = useMemo(() => {
    // ⚡ Bolt: memoize cart calculations to avoid expensive getPorId (O(n)) lookups on every render
    const qtyTotal = Object.values(items).reduce((a, b) => a + b, 0)

    let priceTotal = 0
    const itemsList = []

    for (const [id, qty] of Object.entries(items)) {
      const p = getPorId(id)
      if (p) {
        priceTotal += p.preco * qty
        itemsList.push({ produto: p, qty })
      }
    }

    return {
      totalQty: qtyTotal,
      totalPrice: priceTotal,
      cartItems: itemsList
    }
  }, [items])

  return { items, add, remove, set, clear, totalQty, totalPrice, cartItems }
}
