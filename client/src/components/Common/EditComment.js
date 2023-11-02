import React,{useState, useEffect} from 'react'
import { Modal,Button } from 'react-bootstrap'
import { useQuill } from 'react-quilljs'
import "quill/dist/quill.snow.css"
import Date_Picker from './DatePicker'
import { useRoadmapContext } from '../../context/roadmapContext/roadmapContext'
import { SuccessAlert, ErrorAlert } from './Alert'
import striptags from 'striptags'

const EditComment = ({onClose, comment, date, id}) => {
    const [editorContent, setEditorContent] = useState(comment)
    const [richText, setRichText] = useState("")
    const [isAlertVisible, setIsAlertVisible] = useState(false);
    // const {editRoadmapComments} = useAppContext()
    const {editRoadmapComments,selectedDate} = useRoadmapContext()
    const theme = 'snow'
    const modules = {
      toolbar: [["bold","italic","underline","strike"]]
    }
    const formats = ["bold","italic","underline","strike"]
    const {quill,quillRef} = useQuill({
      theme,modules,formats
    })

    const handleEditorSubmit = (e)=>{
      e.preventDefault()
      const htmlOutput = striptags(editorContent);
      if (htmlOutput.length < 10)
    {
      if (!isAlertVisible)
      {
        setIsAlertVisible(true); // Show the alert
        ErrorAlert("Error", "Comment should not be less than 10 characters");
        setTimeout(() =>
        {
          setIsAlertVisible(false); // Hide the alert after a short delay
        }, 2000); // Adjust the delay time as needed
      }
    }else{
        // const htmlOutput = editorContent
        const finalDate = selectedDate || date
        editRoadmapComments({id,htmlOutput,finalDate})
        // SuccessAlert("Message","Comments Successfully added")
        // console.log("htmloutput",quill.root.innerHTML)
        onClose()
      }
  }
   
    useEffect(()=>{
      if(quill){
        quill.on('text-change',(delta,oldDelta,source)=>{
          setEditorContent(quill.root.innerHTML)
            })
            const delta = quill.clipboard.convert(comment)
            quill.setContents(delta)
            const getText = quill.clipboard
        }

    },[quill])
  return (
    <>
        <Modal show onHide={onClose} style={{ marginTop: '130px' }}>
            <Modal.Header  style={{background: "#04246A", borderRadius: "0px",color: "white"}}>Edit Comment
            <button type="button" className="btn-close custom-close-button" style={{ color: "#FFFFFF", fontSize: "30px" }} onClick={onClose}>&times;</button>
            </Modal.Header>
            <Modal.Body>
                <div style={{height: 80}} ref={quillRef}></div>
                <Date_Picker commentDate={date} label={"Date"}/>
            </Modal.Body>
            <Modal.Footer>
                <Button variant='secondary' onClick={onClose}>Cancel</Button>
                <Button variant='primary' onClick={handleEditorSubmit}>Update</Button>
            </Modal.Footer> 
        </Modal>
    </>
  )
}


export default EditComment