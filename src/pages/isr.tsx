import { TimeDisplay } from '../components/TimeDisplay'

export const getStaticProps = () => ({
  props: { 
    time: new Date().toISOString(),
    renderType: 'Incremental Static Regeneration (ISR)' 
  },
  revalidate: 10 // 每10秒再生
})

export default TimeDisplay