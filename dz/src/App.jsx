import './App.css';
import { Heading } from './components/Heading/Heading';
import { Button } from './components/Button/Button';
import { Paragraph } from './components/Paragraph/Paragraph';

function App() {
    const heading = 'Поиск';
    const buttonText = 'Искать';
    const text =
        'Введите название фильма, сериала или мультфильма для поиска и добавления в избранное.';

    return (
        <main className="app">
            <Heading heading={heading} />
            <Paragraph paragraph={text} />
            <Button name={buttonText} />
        </main>
    );
}

export default App;