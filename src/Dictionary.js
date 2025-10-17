import React, { useState } from 'react';

function Dictionary() {
  const [word, setWord] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const searchWord = async () => {
    setError('');
    setResult(null);
    try {
      const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
      if (!res.ok) throw new Error('Word not found');
      const data = await res.json();
      setResult(data[0]);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={word}
        onChange={(e) => setWord(e.target.value)}
        placeholder="Enter a word"
        style={{ padding: '0.5rem', width: '300px' }}
      />
      <button onClick={searchWord} style={{ marginLeft: '1rem', padding: '0.5rem' }}>
        Search
      </button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {result && (
        <div style={{ marginTop: '2rem' }}>
          <h2>{result.word}</h2>
          {result.phonetics[0]?.text && <p>Pronunciation: {result.phonetics[0].text}</p>}
          {result.meanings.map((meaning, idx) => (
            <div key={idx}>
              <h4>{meaning.partOfSpeech}</h4>
              <ul>
                {meaning.definitions.map((def, i) => (
                  <li key={i}>{def.definition}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default Dictionary;
