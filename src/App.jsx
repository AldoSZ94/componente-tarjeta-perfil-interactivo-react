import TarjetaPerfil from './components/TarjetaPerfil';

function App() {
  const datos = [
    {
      id: 1,
      nombre: 'Aldo Sandoval Zepeda',
      profesion: 'Web Developer',
      biografia: 'Nací el 08 de Diciembre de 1994...',
      habilidades: [
        'Aprendizaje rápido',
        'Manejo de presión',
        'Atención al detalle',
      ],
    },
    {
      id: 2,
      nombre: 'Raúl Flores González',
      profesion: 'Contador',
      biografia: 'Nací el 02 de Julio de 1991...',
      habilidades: ['Trabajo en equipo', 'Organizado', 'Trabajo bajo presión'],
    },
  ];

  return (
    <>
      {datos.map((persona) => {
        return <TarjetaPerfil {...persona} />;
      })}
    </>
  );
}
export default App;
