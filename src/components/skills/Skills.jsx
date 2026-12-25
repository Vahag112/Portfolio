import { RiComputerLine } from 'react-icons/ri'
import { ImHtmlFive2 } from "react-icons/im";
import { FaCss3Alt, FaNodeJs, FaReact, FaSass, FaGitAlt } from "react-icons/fa";
import { SiExpress, SiMongodb, SiMongoose, SiTypescript, SiRedux, SiNestjs, SiPostgresql } from "react-icons/si";
import { IoLogoJavascript } from "react-icons/io";
import { AiOutlinePython } from "react-icons/ai";
import Reveal, { RevealText } from '../reveal/Reveal'
import './Skills.scss'

export default function Skills() {
  const list = [
    { icon: <ImHtmlFive2 />, color: '#E34F26', text: 'HTML5' },
    { icon: <FaCss3Alt />, color: '#1572B6', text: 'CSS3' },
    { icon: <FaSass />, color: '#CF649A', text: 'Sass/SCSS' },
    { icon: <IoLogoJavascript />, color: '#E7A020', text: 'JavaScript' },
    { icon: <SiTypescript />, color: '#3178C6', text: 'TypeScript' },
    { icon: <FaReact />, color: '#61DAFB', text: 'React JS' },
    { icon: <FaNodeJs />, color: '#339933', text: 'Node JS' },
    { icon: <SiExpress />, color: 'black', text: 'Express JS' },
    { icon: <SiNestjs />, color: '#E0234E', text: 'Nest JS' },
    { icon: <SiMongodb />, color: '#00ED64', text: 'MongoDB' },
    { icon: <SiMongoose />, color: '#880000', text: 'Mongoose' },
    { icon: <SiPostgresql />, color: '#336791', text: 'PostgreSQL' },
    { icon: <SiRedux />, color: '#7450B3', text: 'Redux-Toolkit' },
    { icon: <AiOutlinePython />, color: '#FFD438', text: 'Python' },
    { icon: <FaGitAlt />, color: '#F24E28', text: 'Git' }
  ]

  return (
    <div className='skill'>
      <div className="background"></div>

      <div className="container">

        <RevealText text="Skills" />

        <Reveal as="p" delay={0.15}>
          I am striving to never stop learning and improving
        </Reveal>

        <div className="content">

          <Reveal className="box" variant="left" delay={0.2}>
            <RiComputerLine />
            <p>Web development</p>
            <span>
              HTML·CSS·SCSS·JS·TS <br />
              REACT·REDUX-TOOLKIT·NODE<br />
              EXPRESS·NEST·MONGODB<br />
              MONGOOSE·POSTGRESQL·PYTHON
            </span>
          </Reveal>

          <div className="box2">
            {list.map((elem, index) => (
              <Reveal
                className="item"
                key={elem.text}
                variant="flip"
                hover
                delay={(index % 5) * 0.08}
              >
                <div className="circle" style={{ background: elem.color }}>
                  {elem.icon}
                </div>

                <span>{elem.text}</span>
              </Reveal>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}