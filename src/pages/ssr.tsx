import { TimeDisplay } from '../components/TimeDisplay'

export const getServerSideProps = () => ({
  props: { 
    time: new Date().toISOString(),
    renderType: 'Server-Side Rendering (SSR)' 
  }
})

export default TimeDisplay