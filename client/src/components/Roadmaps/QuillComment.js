import React, { useState } from 'react'
import { useAppContext } from '../../context/appContext'
import EditComment from '../Common/EditComment'
import { useRoadmapContext } from '../../context/roadmapContext/roadmapContext'
import { useAuthValidator } from '../../utils/validators';
const QuillComment = ({id,color, avatar, name, desc,type,dates}) => {
    const [isHover, setIsHover] = useState(false)
    const [isModal, setIsModal] = useState(false)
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
            <div className="col text-truncate" key={id}>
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
               {isModal && <EditComment onClose={handleCloseModal} comment={desc} date={dates} reqId={id}/>}
              <div className="d-block text-muted text-truncate" key={id}>
                {/* {desc[0]==='<'?
                 <span
                 dangerouslySetInnerHTML={{
                   __html: `${desc}`,
                  }}
                  />
                  :
                  desc
                } */}
                  {desc.length > 80 ? (
    <>
      {desc.match(/.{1,80}/g).map((line, index) => (
        <span key={index}>
          {line}
          <br />
        </span>
      ))}
    </>
  ) : (
    <>
      {desc[0] === '<' ? (
        <span
          dangerouslySetInnerHTML={{
            __html: `${desc}`,
          }}
        />
      ) : (
        desc
      )}
    </>
  )}
              </div>
            </div>
          </div>
        </div>
      }
    </>
  );
};


export default  React.memo(QuillComment);