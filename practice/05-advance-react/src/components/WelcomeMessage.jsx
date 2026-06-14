const WelcomeMessage = ({ onGetPostsClick }) => {
  return (
    <center className="welcome-message">
      <h3>there are no posts!</h3>
      <button type="button" className="btn btn-primary" onClick={onGetPostsClick}>
        Get posts from server
      </button>
    </center>
  );
};

export default WelcomeMessage;
