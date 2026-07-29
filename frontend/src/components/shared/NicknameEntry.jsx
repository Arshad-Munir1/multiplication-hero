import { useState } from 'react';
import Button from './Button';
import ErrorMessage from './ErrorMessage';

const NICKNAME_PATTERN = /^[a-zA-Z0-9 _.-]{1,20}$/;

export default function NicknameEntry({ onSubmit }) {
  const [nickname, setNickname] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | done | error
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = nickname.trim();

    if (!NICKNAME_PATTERN.test(trimmed)) {
      setError('Enter a nickname (1-20 characters).');
      return;
    }

    setStatus('submitting');
    setError('');
    try {
      await onSubmit(trimmed);
      setStatus('done');
    } catch (err) {
      setStatus('error');
      setError(err.message || 'Could not submit score. Try again.');
    }
  }

  if (status === 'done') {
    return <div className="submit-confirmation">Score submitted, {nickname.trim()}!</div>;
  }

  return (
    <form className="nickname-form" onSubmit={handleSubmit}>
      <input
        className="nickname-input"
        type="text"
        placeholder="Enter nickname"
        maxLength={20}
        value={nickname}
        onChange={(event) => setNickname(event.target.value)}
        disabled={status === 'submitting'}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
        name="hero-nickname"
      />
      <ErrorMessage message={error} />
      <Button type="submit" full disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Submitting...' : 'Submit score'}
      </Button>
    </form>
  );
}
