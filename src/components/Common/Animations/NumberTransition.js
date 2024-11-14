import React from 'react'
import { animated, useSpring} from '@react-spring/web'


function Number({n}){
    const {number} = useSpring({
        from: { number: 0, transform: 'translateY(100%)' },
        to: { number: n, transform: 'translateY(0%)' },
        delay: 100,
        config: { mass: 1, tension: 120, friction: 14},
    })
    return <animated.div style={{transform: number.to(() =>'translateY(0%)')}}>{number.to(n => n.toFixed(0))}</animated.div>
}
const NumberTransition = ({isVisible, children}) => {
  return (
    <>
        <Number n={children}/>
    </>
  )
}

export default NumberTransition