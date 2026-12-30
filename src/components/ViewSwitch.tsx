import type { View } from './BookItem'
import { Icon } from './Icon'

interface Props {
  view: View
  onChange: (view: View) => void
}

export function ViewSwitch({ view, onChange }: Props) {
  return (
    <div className="views" role="group" aria-label="View">
      {(['grid', 'shelf'] as const).map((option) => (
        <button
          key={option}
          aria-label={option === 'grid' ? 'Grid' : 'Shelf'}
          data-tip={option === 'grid' ? 'covers' : 'compare lengths'}
          aria-pressed={view === option}
          onClick={() => onChange(option)}
        >
          <Icon name={option} />
        </button>
      ))}
    </div>
  )
}
