import React, { useState } from 'react';

const Form: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      setError('All fields are required');
      setSuccess('');
      return;
    }
    if (!email.includes('@')) {
      setError('Invalid email');
      setSuccess('');
      return;
    }
    setError('');
    setSuccess('Form submitted successfully!');
  };

  return (
    <form data-testid="form" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Name:</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      {error && <p role="alert">{error}</p>}
      {success && <p>{success}</p>}
      <button type="submit">Submit</button>
    </form>
  );
};

export default Form;