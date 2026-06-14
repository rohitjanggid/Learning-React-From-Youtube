function AppTime() {

    let time = new Date();

  return (
    <div className="clock-container">
      <p>This is the current time: {time.toLocaleDateString()} - {time.toLocaleTimeString()}</p>
    </div>
  );
}

export default AppTime;
