// README-RULE: Header
import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="todo-header">
      <p className="todo-eyebrow">A little progress every day</p>
      <h1 className="todo-title">My Daily Tasks</h1>
      <p className="todo-subtitle">Make today count, one task at a time.</p>
    </header>
  );
}

export default Header;
