import { useState } from 'react';
import { Input } from '../Input/Input';
import { Button } from '../Button/Button';
import './Form.css';

export const Form = ({ onSubmit }) => {
  const [team1, setTeam1] = useState('');
  const [team2, setTeam2] = useState('');
  const [event, setEvent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ team1, team2, event });
    setTeam1('');
    setTeam2('');
    setEvent('');
  };

  return (
    <form className="ui-form" style={{ maxWidth: '100%' }} onSubmit={handleSubmit}>
      <h3 style={{ marginTop: 0 }}>Добавить матч в расписание</h3>
      <Input
        label="Команда 1"
        placeholder="Например: Team Spirit"
        value={team1}
        onChange={(e) => setTeam1(e.target.value)}
        required
      />
      <Input
        label="Команда 2"
        placeholder="Например: Natus Vincere"
        value={team2}
        onChange={(e) => setTeam2(e.target.value)}
        required
      />
      <Input
        label="Турнир"
        placeholder="Например: IEM Cologne"
        value={event}
        onChange={(e) => setEvent(e.target.value)}
        required
      />
      <Button type="submit">Добавить матч</Button>
    </form>
  );
};
