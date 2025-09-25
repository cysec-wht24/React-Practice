import './App.css';

type Greeting = {
  name: string;
}

const Greeting: React.FC<Greeting> = ({ name }) => {
  return <h1>Hello {name}</h1>
};

export default function App() {
  return (
    <div className="content">
      <Greeting name="Manomay" />
      <Greeting name="World" />
    </div>
  );
}

