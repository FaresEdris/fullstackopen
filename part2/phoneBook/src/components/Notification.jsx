const Notifaction = ({ message,error }) => {
  if (message === null) {
    return null
  }
  
  return (
    <div className={error === true ? 'error' : 'notification'}>
      {message}
    </div>
  )
}

export default Notifaction