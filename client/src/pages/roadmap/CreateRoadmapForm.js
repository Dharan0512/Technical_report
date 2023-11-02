import React from 'react'
import Title from '../../components/Roadmaps/Title'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlusSquare,
  faEdit
} from "@fortawesome/free-solid-svg-icons";
import CreateForm from '../../components/Roadmaps/CreateForm';

const createIcon= (
  <FontAwesomeIcon icon={faPlusSquare} style={{ color: "#ef343d" }} />
);
const editIcon = (
  <FontAwesomeIcon icon={faEdit} style={{color: '#ef343d'}}/>
)

const CreateRoadmapForm = () => {
    const createRoadmap = [
        {title: "New Roadmap",region: ""}
    ]
    const editRoadmap = [
        {title: "Edit Roadmap",region: ""}
    ]
  return (
    <>
        <Title dataProps={createRoadmap} icon={createIcon}/>
        
        {/* <MultiStepForm /> */}
        <CreateForm/>
    </>
  )
}

export default CreateRoadmapForm