import { TimeDisplay } from '../components/TimeDisplay'

export const getStaticProps = () => ({
  props: { 
    time: new Date().toISOString(),
    renderType: 'Static Site Generation (SSG)' 
  }
})

export default TimeDisplay