import { CardList } from './components/CardList';

function App() {
  let nombre: string = "Javier";
  const edad: number = 36;
  let isActive: boolean = true;

  return (
    <>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>Listado de Apps Publicadas</h1>
      <CardList />
    </>
  );
}

export default App
