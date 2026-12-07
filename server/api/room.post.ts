import { differenceInCalendarDays } from 'date-fns'
import { useApi } from "~~/server/utils/api"
import { withSession } from '~~/server/utils/session'

export default defineEventHandler(async (event) => {
  const api = useApi(event)
  const payload = await readBody(event)
  const selisih = differenceInCalendarDays(new Date(payload.endDate), new Date(payload.startDate))
  const res = await api('booking/room-available', {
    method: 'POST',
    body: withSession(event, payload),
  })
  res.selisih = selisih == 0 ? 1 : selisih;
  return res
})