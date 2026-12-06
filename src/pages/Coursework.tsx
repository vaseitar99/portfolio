import './Coursework.css';
import buLogo from '../assets/buLogo.jpg';

interface Course {
  code: string;
  title: string;
  description: string;
  skills: string[];
}

const COURSES: Course[] = [
  {
    code: 'CS521',
    title: 'Information Systems with Python',
    description: 'An object-oriented approach to software design and development using Python.',
    skills: ['Python', 'OOP', 'Data Structures', 'File I/O'],
  },
  {
    code: 'CS526',
    title: 'Data Structures and Algorithms',
    description: 'Fundamental components of programs using various data structures to solve computational problems, and implement data structures using a high-level programming language.',
    skills: ['Java', 'Algorithms', 'Big-O Analysis', 'Trees & Graphs'],
  },
  {
    code: 'CS622',
    title: 'Advanced Programming Techniques',
    description: 'Polymorphism, containers, libraries, method specifications, large-scale code management, use of exceptions, concurrent programming, functional programming, programming tests.',
    skills: ['Java', 'Concurrency', 'Functional Programming', 'Unit Testing'],
  },
  {
    code: 'CS665',
    title: 'Software Design and Patterns',
    description: 'Software design principles, the object-oriented paradigm, unified modeling language; creational, structural, and behavioral design patterns; OO analysis and design; software architectures and frameworks; code refactoring.',
    skills: ['Design Patterns', 'UML', 'SOLID Principles', 'Refactoring'],
  },
  {
    code: 'CS682',
    title: 'Information Systems Analysis and Design',
    description: 'Object-oriented methods of information systems analysis and design for organizations with data-processing needs.',
    skills: ['System Architecture', 'Agile / SDLC', 'Requirements Modeling', 'UML'],
  },
  {
    code: 'CS601',
    title: 'Frontend Web Development',
    description: 'Modern client-side web architecture, semantic HTML5, responsive CSS, TypeScript, and component-based single-page applications.',
    skills: ['React', 'TypeScript', 'HTML5 APIs', 'CSS Grid & Flexbox'],
  },
];

export default function Coursework() {
  return (
    <section>
      <div className="course-container">
        <aside id="about">
          <img src={buLogo} alt="Boston University Logo" />
            <h2>Master's Degree</h2>
            <p>
              I am currently pursuing my Master of Science in Software 
              Development at Boston University. I am enrolled in CS601: 
              Frontend Web Development, which is my sixth course in the 
              program, with two remaining. Through this degree, I am 
              building practical software engineering skills to apply 
              in my career.
            </p>
        </aside>
        <div className="courses" id="courses">
          <h1>My Courses</h1>
          <div className="course-grid" id="course-grid">
            {COURSES.map((course) => (
              <article key={course.code} className="course">
                <div>
                  <h2>
                    {course.code}: {course.title}
                  </h2>
                  <p>{course.description}</p>
                </div>

                <ul className="course-skills" aria-label="Skills learned">
                  {course.skills.map((skill) => (
                    <li key={skill} className="skill-tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}