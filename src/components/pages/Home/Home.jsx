import Container from '../../common/Container/Container'
import Content from '../../common/Content/Content'
import Image from '../../common/Image/Image'
import './Home.css'
const Home = () => {
  return (
    <div>
      <h1>Home</h1>
      <Container>
        <Content />
        <Image />
      </Container>
    </div>
  )
}

export default Home
