import React from 'react';

const NotFoundPage = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Page Not Found</h1>
      <p style={styles.message}>No record was found for the provided ID. Please check the URL and try again.</p>
    </div>
  );
};

const styles = {
  container: {
    textAlign: 'center',
    marginTop: '100px',
  },
  title: {
    fontSize: '48px',
    color: '#333',
  },
  message: {
    fontSize: '20px',
    color: '#777',
  },
};

export default NotFoundPage;
