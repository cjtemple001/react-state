import { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    
    // Initialize state
    this.state = {
      person: {
        fullName: "temple chijioke",
        bio: "Full Stack Developer with 5+ years of experience in React, Node.js, and cloud technologies.",
        imgSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
        profession: "Software Engineer"
      },
      shows: false,
      mountTime: new Date(),
      timeSinceMount: "0 seconds"
    };
  }

  // Toggle the show state
  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  };

  // Component lifecycle methods
  componentDidMount() {
    // Set up interval to update time since mount
    this.intervalId = setInterval(() => {
      const now = new Date();
      const diffInSeconds = Math.floor((now - this.state.mountTime) / 1000);
      
      // Convert seconds to a readable format
      const hours = Math.floor(diffInSeconds / 3600);
      const minutes = Math.floor((diffInSeconds % 3600) / 60);
      const seconds = diffInSeconds % 60;
      
      let timeString = "";
      if (hours > 0) timeString += `${hours}h `;
      if (minutes > 0) timeString += `${minutes}m `;
      timeString += `${seconds}s`;
      
      this.setState({
        timeSinceMount: timeString
      });
    }, 1000); // Update every second
  }

  componentWillUnmount() {
    // Clean up the interval when component unmounts
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>Person Profile Dashboard</h1>
          
          <button 
            onClick={this.toggleShow}
            className="toggle-btn"
          >
            {shows ? "Hide Profile" : "Show Profile"}
          </button>

          {/* Time since mount display */}
          <div className="time-counter">
            <p>Time since component mounted: <strong>{timeSinceMount}</strong></p>
          </div>

          {/* Conditionally render profile based on shows state */}
          {shows && (
            <div className="profile-card">
              <div className="profile-header">
                <img 
                  src={person.imgSrc} 
                  alt={person.fullName}
                  className="profile-img"
                />
                <div className="profile-info">
                  <h2>{person.fullName}</h2>
                  <h3 className="profession">{person.profession}</h3>
                </div>
              </div>
              
              <div className="profile-body">
                <h4>About Me:</h4>
                <p className="bio">{person.bio}</p>
                
                <div className="profile-details">
                  <div className="detail">
                    <span className="label">Full Name:</span>
                    <span>{person.fullName}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Profession:</span>
                    <span>{person.profession}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!shows && (
            <div className="hidden-state">
              <p>Click the button above to reveal the profile</p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;