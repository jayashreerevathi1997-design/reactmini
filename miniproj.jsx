import { useState, Component } from 'react';
import './miniproj.css';

// 1. Personal Bio Component
function PersonalBio({ name, age, bio }) {
  return (
    <div className="bio-card">
      <h1 className="bio-name">{name}</h1>
      <p className="bio-age">Age: {age}</p>
      <p className="bio-text">{bio}</p>
    </div>
  );
}

// 2. Greeting App Component
function Greeting({ name, bgColor = "#4CAF50" }) {
  const style = {
    backgroundColor: bgColor,
    padding: "20px 40px",
    borderRadius: "8px",
    color: "white",
    fontSize: "1.5rem",
    textAlign: "center",
    margin: "20px auto",
    maxWidth: "400px",
  };

  return (
    <div style={style}>
      Hello, {name}!
    </div>
  );
}

// 3. Simple Counter Component
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-card">
      <h2>Counter</h2>
      <p className="counter-value">{count}</p>
      <button className="counter-btn" onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

// 4. Hobbies List Component
function HobbiesList({ hobbies }) {
  return (
    <div className="hobbies-card">
      <h2>My Hobbies</h2>
      <ul className="hobbies-list">
        {hobbies.map((hobby, index) => (
          <li key={index} className="hobby-item">{hobby}</li>
        ))}
      </ul>
    </div>
  );
}

// 5. Welcome Message Component (Functional with inline styling)
function WelcomeMessage() {
  const style = {
    fontSize: "2rem",
    color: "#ff6b6b",
    textAlign: "center",
    padding: "30px",
    margin: "30px auto",
    maxWidth: "500px",
    backgroundColor: "#fff5f5",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(255, 107, 107, 0.3)",
    fontWeight: "bold",
  };

  return (
    <div style={style}>
      Welcome to React Learning!
    </div>
  );
}

// 6. Click Counter (Class Component)
class ClickCounter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div className="click-counter-card">
        <h2>Click Counter (Class)</h2>
        <p className="counter-value">{this.state.count}</p>
        <button className="counter-btn" onClick={this.increment}>
          Click Me
        </button>
      </div>
    );
  }
}

// 7. Show/Hide Text Component
function ShowHideText({ show = true }) {
  return (
    <div className="show-hide-card">
      <h2>Show/Hide Text</h2>
      {show && <p className="show-text">Hello, World!</p>}
      {!show && <p className="hide-text">Text is hidden</p>}
    </div>
  );
}

// 8. Class Component Timer
class Timer extends Component {
  constructor(props) {
    super(props);
    this.state = { time: new Date() };
  }

  componentDidMount() {
    this.timerID = setInterval(() => {
      this.setState({ time: new Date() });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timerID);
  }

  render() {
    return (
      <div className="timer-card">
        <h2>Live Timer</h2>
        <p className="timer-display">
          {this.state.time.toLocaleTimeString()}
        </p>
      </div>
    );
  }
}

export { PersonalBio, Greeting, Counter, HobbiesList, WelcomeMessage, ClickCounter, ShowHideText, Timer };
