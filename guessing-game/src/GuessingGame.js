import React, { useState, useEffect } from 'react';
import { Button, Form } from 'react-bootstrap';

const GuessingGame = () => {
  const [luckyNumber, setLuckyNumber] = useState(null);
  const [userGuess, setUserGuess] = useState('');
  const [guessCount, setGuessCount] = useState(0);
  const [message, setMessage] = useState('Start Guessing');

  useEffect(() => {
    const storedLuckyNumber = localStorage.getItem('luckyNumber');
    const storedGuessCount = localStorage.getItem('guessCount');

    if (storedLuckyNumber && storedGuessCount) {
      setLuckyNumber(Number(storedLuckyNumber));
      setGuessCount(Number(storedGuessCount));
    } else {
      resetGame();
    }
  }, []);

  const resetGame = () => {
    const newLuckyNumber = Math.floor(Math.random() * 100) + 1;
    setLuckyNumber(newLuckyNumber);
    setGuessCount(0);
    setMessage('Start Guessing');
    localStorage.setItem('luckyNumber', newLuckyNumber);
    localStorage.setItem('guessCount', 0);
  };

  const handleGuess = (e) => {
    e.preventDefault();
    if (!userGuess) return;

    const guess = Number(userGuess);
    setGuessCount((prevCount) => {
      const newCount = prevCount + 1;
      localStorage.setItem('guessCount', newCount);
      return newCount;
    });

    if (guess === luckyNumber) {
      setMessage('You guessed the Lucky Number!');
    } else if (guess > luckyNumber) {
      setMessage('Number is too high');
    } else {
      setMessage('Number is too low');
    }

    setUserGuess('');
  };

  return (
    <div className="text-center">
      <h1>I am thinking of a number between 1 and 100. Guess the Lucky Number!</h1>
      <p>You have made {guessCount} guesses</p>
      
      <Form onSubmit={handleGuess}>
        <Form.Control
          type="number"
          value={userGuess}
          onChange={(e) => setUserGuess(e.target.value)}
          placeholder="Enter your guess"
          className="my-3"
        />
        <Button type="submit" variant="primary">Guess</Button>
      </Form>

      <Button onClick={resetGame} variant="secondary" className="mt-3">Reset</Button>
      <p>{message}</p>
    </div>
  );
};

export default GuessingGame;