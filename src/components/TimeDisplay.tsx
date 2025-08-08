import { FC } from 'react'

type Props = { 
  renderType: string 
  time: string
}

export const TimeDisplay: FC<Props> = ({ renderType, time }) => (
  <div>
    <h2>{renderType}</h2>
    <p>Generated at: {time}</p>
  </div>
)