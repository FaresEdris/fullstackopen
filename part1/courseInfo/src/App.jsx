const Header = (props) => {
  return <h1>{props.course}</h1>
}
const Total = (props) => {
  return <p>Number of exercises {props.exercises}</p>
}
const Part = (props) => {
  return (
      <p>
        {props.part} {props.exercises}
      </p>
  )
}
const Content = (props) => {
  return (
      <>
        <Part part={props.part[0]} exercises={props.exercises[0]} />
        <Part part={props.part[1]} exercises={props.exercises[1]} />
        <Part part={props.part[2]} exercises={props.exercises[2]} />
      </>
  )
}
const App = () => {
  const course = 'Half Stack application development'
  const parts = [
    {
      name: 'Fundamentals of React',
      exercises: 10
    },
    {
      name: 'Using props to pass data',
      exercises: 7
    },
    {
      name: 'State of a component',
      exercises: 14
    }
  ]

  return (
    <div>
      <Header course={course} />
      <Content part={[parts[0].name, parts[1].name, parts[2].name]} exercises={[parts[0].exercises, parts[1].exercises, parts[2].exercises]} />
      <Total exercises={parts[0].exercises + parts[1].exercises + parts[2].exercises} />
    </div>
  )
}

export default App