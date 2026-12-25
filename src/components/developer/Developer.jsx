import './Developer.scss'
import i1 from '../../images/dev1.png'
import { FaRegEnvelope } from 'react-icons/fa'
import { SlLocationPin } from 'react-icons/sl'
import { FiBriefcase, FiDownload } from 'react-icons/fi'
import { Typewriter } from 'react-simple-typewriter'
import Reveal, { RevealText } from '../reveal/Reveal'

export default function Developer() {
    const skills = [
        "HTML", "CSS", "JS", "TS", "REACT", "NODE",
        "EXPRESS", "NEST", "MONGODB", "MONGOOSE",
        "POSTGRESQL", "PYTHON"
    ]

    return (
        <div className='developer'>
            <div className="container">

                <RevealText text="Developer" />

                <div className="content">

                    <Reveal className="item" variant="left" distance={60} delay={0.1}>
                        <div className="box">
                            <img src={i1} alt='Vahagn' />
                            <h3>Vahagn <span>Full-stack developer</span></h3>
                        </div>

                        <div className="detal">
                            <p><FaRegEnvelope />panosyanvahagn80@gmail.com</p>
                            <p><SlLocationPin />Armenia</p>
                            <p><FiBriefcase />Full-time / Freelancer</p>

                            <div className="skills">
                                {skills.map((elem) => (
                                    <span key={elem}>{elem}</span>
                                ))}
                            </div>
                        </div>

                        <a href="/Panosyan_CV_.pdf" download='Panosyan_CV_.pdf'>
                            <button>Download CV <FiDownload /></button>
                        </a>
                    </Reveal>

                    <Reveal className="item2" variant="right" distance={60} delay={0.25}>
                        <div className="box">
                            <h3>
                                Hey <br /> I'm Vahagn,<br />
                                <Typewriter
                                    words={['Full-stack Developer', 'MERN stack Developer']}
                                    loop={0}
                                    cursor
                                    cursorStyle='|'
                                    typeSpeed={100}
                                    deleteSpeed={70}
                                    delaySpeed={1500}
                                />
                            </h3>

                            <p>
                                I help businesses grow by crafting amazing web experiences.
                                If you’re looking for a developer that likes to get stuff done,
                            </p>

                            <span className='talk'>
                                let’s talk
                                <div className="circle"><FaRegEnvelope /></div>
                            </span>
                        </div>

                        <div className="detal">
                            <p><span>3</span>Programming <br /> Languages</p>
                            <p><span>15</span>Development <br /> Tools</p>
                            <p><span>1+</span>Year of <br /> Experience</p>
                        </div>
                    </Reveal>

                </div>
            </div>
        </div>
    )
}