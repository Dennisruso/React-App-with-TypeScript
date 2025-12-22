// Define the shape of props this component expects
// Using a TypeScript interface provides compile-time safety
interface GreetingProps {
  // 'name' must be a string; passing anything else will cause a type error
  name: string
}

// Functional React component typed with our props
// You can use React.FC<GreetingProps>, but annotating the parameter is often clearer
const Greeting = ({ name }: GreetingProps) => {
  // JSX expression that renders the greeting
  return <div className="greeting">Hello, {name}!</div>
}

export default Greeting
