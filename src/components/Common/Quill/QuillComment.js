import React, { useState } from 'react'
import EditComment from '../EditComment';
import { useAuthValidator } from '../../../utils/validators';
import RichTextComponent from '../../../utils/RichTextComponent';
const QuillComment = ({id,color, avatar, name, desc,type,dates,isOnboardingComponent=false,isProjectComponent=false,actionValue=""}) => {
    const [isHover, setIsHover] = useState(false)
    const [isModal, setIsModal] = useState(false)
    const [isExpanded, setIsExpanded] = useState(false);
    // const {isLoading, editRoadmapComments} = useAppContext()
    // const {isLoading, editRoadmapComments,isCommentLoading} = useRoadmapContext()
    const { hasPermission,hasAnyPermission } = useAuthValidator();
    const hasProjectFullAccess = hasAnyPermission(["PROJECTS_FULLACCESS"]);
   
    const handleIsHover = ()=>{
        setIsHover(true)
    }
    const handleIsHoverOut=()=>{
        setIsHover(false)
    }
    const handleEditComment=()=>{
      setIsModal(true) 
    }
    const handleCloseModal=()=>{
      setIsModal(false)
    }
    
  return (
    <>
      {/* <div className="list-group list-group-flush list-group-hoverable"> */}
      {
        <div className="list-group-item" onMouseOver={handleIsHover} onMouseOut={handleIsHoverOut} key={id}>
          <div className="row align-items-center">
            <div className={`col-auto  ${desc[100]=="<" ? "mb-3":""}`} title={type} data-bs-toggle="tooltip"
                        data-bs-placement="top">
                <span className={`badge bg-${color}`}></span>
            </div>
            <div className={`col-auto ${desc[100]=="<" ? "mb-3":""}`}>
                {/* <span className="avatar">{avatar}</span> */}
              <span className="avatar avatar-sm round icon-eye">
                  {`${avatar[0]}`} 
              </span>
            </div>
            <div key={id}
             className={`col ${isExpanded ? "text-wrap" : "text-truncate"}`} 
      onClick={() => setIsExpanded(!isExpanded)} // Toggle expand on click
      style={{ cursor: "pointer" }} // Indicate it's clickable
            >
              <span>
               <a className='text-reset'>{<b>{name}</b>}</a>&nbsp;
              </span>
               <span className='text-muted'>
                &nbsp;
                &nbsp;
               {dates}
               </span>
               {
                hasProjectFullAccess && (
                  isHover && (
                    <a style={{float: "right"}} className={`${type==="GEN"?"quillEdit":"quillEditNone"}`} onClick={handleEditComment}>Edit</a>
                    )
                )
               }
               {isModal && <EditComment onClose={handleCloseModal} comment={desc} date={dates} reqId={id} isOnboardingComponent={isOnboardingComponent} isProjectComponent={isProjectComponent} actionValue={actionValue}/>}
              <span className={`d-block text-muted ${isExpanded ? "" : "text-truncate"}`} key={id}>
                <span className='d-inline'>
                  <RichTextComponent richText={desc}/>
                </span>
              </span>
            </div>
          </div>
        </div>
      }
    </>
  );
};


export default  React.memo(QuillComment);