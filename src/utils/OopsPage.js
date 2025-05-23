import React from 'react'

const OopsPage = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Oops!</h1>
      <p style={styles.message} className='mt-3'>
        It seems like there's a connection issue. The server might be down or unreachable. Please check your connection or try again later.
      </p>
    </div>
  )
}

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

export default OopsPage