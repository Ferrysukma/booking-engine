interface ExtraPriceLine {
  hargaEkstra?: number | null
  harga?: number | null
  qtyEkstra?: number | null
}

export const extraUnitPrice = (e: ExtraPriceLine) => e.hargaEkstra ?? e.harga ?? 0

export const extraLineTotal = (e: ExtraPriceLine) => extraUnitPrice(e) * (e.qtyEkstra ?? 0)

export const sumExtras = (list?: ExtraPriceLine[] | null) =>
  (list ?? []).reduce((sum, e) => sum + extraLineTotal(e), 0)
