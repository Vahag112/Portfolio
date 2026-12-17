import './About.scss'
import i1 from '../../images/about.jpg'
import Reveal from '../reveal/Reveal'

export default function About() {
  return (
    <div className='about'>
      <div className="container">

        <Reveal as="h2">
          About Me
        </Reveal>

        <Reveal className="content" delay={150}>
          <h3>Hello!</h3>
          <p>I'm Vahagn, a passionate Full-stack Developer focused on building modern, responsive, and user-friendly web applications using technologies like React, Next.js, Node.js, and NestJS.</p>

          <p>I enjoy working on both frontend and backend, building REST APIs, implementing authentication, and working with databases. I'm also currently exploring Data Analysis and expanding my knowledge in Python and data-driven technologies.</p>

          <p>I'm always eager to learn, take on new challenges, and grow as a developer.</p>
        </Reveal>

        <Reveal delay={300}>
          <img src={i1} alt='' />
        </Reveal>

      </div>
    </div>
  )
}
