import ClipText from "./ClipText"
import CumusPage from "./CumusPage"
import HozVideo from "./HozVideo"
import MainVideo from "./MainVideo"
import Marquee from "./Marquee"

const Wave = () => {
  return (
    <div id="wave">
      <MainVideo />
      <Marquee />
      <HozVideo />
      <ClipText />
      <CumusPage />
    </div>
  )
}

export default Wave