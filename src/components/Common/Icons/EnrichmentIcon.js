import { IconTrash, IconTrashFilled } from '@tabler/icons-react';
import React from 'react'

const EnrichmentIcon = ({IconName,...props}) => {

  switch (IconName) {
    case "IconTrash":
     return  <IconTrash {...props}/>
    case "IconTrashFilled":
     return <IconTrashFilled {...props}/>
     default:
      break;
  } 
}

export default EnrichmentIcon
