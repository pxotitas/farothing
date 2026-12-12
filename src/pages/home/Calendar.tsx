import { useState } from 'react'
import styles from './Home.module.css'

const WEEKDAYS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']

function buildMonth(today: Date) {
  const year = today.getFullYear()
  const month = today.getMonth()
  const offset = new Date(year, month, 1).getDay()
  const days = new Date(year, month + 1, 0).getDate()
  const cells: (number | null)[] = Array.from({ length: offset }, () => null)
  for (let day = 1; day <= days; day++) cells.push(day)
  while (cells.length % 7) cells.push(null)
  const weeks: (number | null)[][] = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
  return weeks
}

export function Calendar() {
  const [today] = useState(() => new Date())
  const weeks = buildMonth(today)
  const title = today.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })

  return (
    <table className={styles.calendar}>
      <caption>{title}</caption>
      <thead>
        <tr>
          {WEEKDAYS.map((day) => (
            <th key={day} scope="col">
              {day}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {weeks.map((week, i) => (
          <tr key={i}>
            {week.map((day, j) => (
              <td key={j} className={day === today.getDate() ? styles.today : undefined}>
                {day ?? '-'}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
