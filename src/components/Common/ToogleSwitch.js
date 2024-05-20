import React from 'react'
import { Form} from 'react-bootstrap'

const ToogleSwitch = ({label, isDisabled=null, isChecked=null, isDefaultChecked}) => {
  return (
    <>
    <Form>
      <Form.Switch
        inline
        label={label}
        disabled={isDisabled}
        id='toggleswitchbox'
        checked={isChecked}
        defaultChecked={isDefaultChecked}
      />
    </Form>
    </>
  )
}

export default ToogleSwitch