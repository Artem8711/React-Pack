// el = document.createElement(type)
// el.textContent = 'content'
// el.title = ''

// React.createReactElement(type, attrs, content)

// JSX - спец. синтаксис (синт. цукор)
/* <type atrrs>content</type> */

// Babel: jsx => js

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

function App() {
  const isLight = true;
  const isGreating = true;
  return (
    <>
      <Greating isGreatingTheme={isGreating} />
      <ThemeButton isLightTheme={isLight} />
    </>
  );
}

function ThemeButton(props) {
  const { isLightTheme } = props;

  const buttonStyle = {
    color: isLightTheme ? 'black' : 'white',
    backgroundColor: isLightTheme ? 'white' : 'black'
  };

  return <button style={buttonStyle}>Switch to{isLightTheme ? `dark` : `light`}</button>;
}

function Greating(props) {
  const { isGreatingTheme } = props;

  // Выбираем, что показывать в зависимости от isGreatingTheme
  const content = isGreatingTheme ? <h1>Антон</h1> : <h1>Hello</h1>;

  return content;
}
