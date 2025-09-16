// Import Components
import Hero from '../../components/2-hero/Hero'
import Main from '../../components/3-main/Main'
import LatestBuilds from '../../components/4-latest_builds/LatestBuilds'
import HowDone from '../../components/5-process/Process'
import Webflow from '../../components/6-services/Services'
import ContactUs from '../../components/7-contactUs/ContactUs'

// Import styles
import "./Home.css"
const Home = () => {
    return (
        <div className='home'>
            <Hero />
            <Main />
            <LatestBuilds />
            <HowDone />
            <Webflow />
            <ContactUs />
        </div>
    )
}

export default Home