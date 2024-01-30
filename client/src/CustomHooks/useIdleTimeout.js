import { useContext, useState } from "react"
import { useIdleTimer } from "react-idle-timer"
import { useLoginContext } from "../context/loginContext/loginContext"
/**
 * @param onIdle - function to notify user when idle timeout is close
 * @param idleTime - number of seconds to wait before user is logged out
 */
const useIdleTimeout = ({ onIdle, idleTime = 1 }) => {
    const idleTimeout = 1000 * idleTime;
    const [isIdle, setIdle] = useState(false)
    const [state, setState] = useState('Idle')
      const onActive = () => {
        setState('Active')
       }
    const handleIdle = () => {
        setIdle(true)
        setState('Idle')
        // logoutUser()
    }
    const idleTimer = useIdleTimer({
        timeout: idleTimeout,
        onActive,
        // promptTimeout: idleTimeout / 2,
        // onPrompt: onIdle,
        onIdle: handleIdle,
        throttle: 500
    })
    return {
        isIdle,
        setIdle,
        idleTimer
    }
}
export default useIdleTimeout;