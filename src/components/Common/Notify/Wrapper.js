import styled from "styled-components";

export const EmailWrapper = styled.div`
  .header h5 {
    margin-top: 1rem;
    margin-bottom: 1.8rem;
    margin-left: 1rem;
  }
  .send-icon-wrapper, .send-icon {
    padding-top: 1rem;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  
  .send-icon  span {
    padding-bottom: 1rem;
    padding-top: 1rem;
  }
  .skip-icon {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 0.5rem;
  }

  .skip-icon span{
    padding: 0.2rem 0.2rem;
  }

  .attach-icon {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: end;
  }
  .attach-icon button{
    padding: 0.2rem 0.9rem;
  }

  .subject-header {
    margin-top: 1rem;
    margin-left: 1rem;
  }
  .paper-clip-rotate {
    // rotate a icon 45dege
    transform: rotate(45deg);
  }
  .col-1 {
    height: 0px !important;
  }
  .col-10 {
    margin-left: -14px;
  }
  button {
    border-radius: 10px;
  }
`;

export const FileUploadWrapper = styled.div`
  * {
    cursor: pointer;
  }
  .hightlighter > b > u:hover {
    font-weight: 700;
  }

  input[type="file"] {
    display: none;
  }

  .icon-wrapper {
    display: inline-block;
    background-color: #fefefe;
  }
  .icon-wrapper-circle {
    width: 20px; /* Adjust size as needed */
    height: 20px; /* Adjust size as needed */
    background-color: #04246a; /* Background color of the circle */
    border-radius: 50%; /* Make the element round */
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    left: 229px;
    bottom: 62px;
  }
  .icon-wrapper-2 {
    color: white;
  }

  .image-upload-wrap {
    margin-top: 20px;
    border: 1px dashed #5e5e5e;
    position: relative;
  }

  .image-dropping,
  .image-upload-wrap:hover {
    border: 1px dashed #5e5e5e;
  }

  .image-title-wrap {
    padding: 0 15px 15px 15px;
    color: #222;
  }

  .drag-text {
    text-align: center;
    width: 450px;
    padding: 25px 50px;
  }

  .drag-text h3 {
    font-weight: 100;
    text-transform: uppercase;
    color: #5e5e5e;
    padding: 60px 0;
  }

  .file-upload-image {
    max-height: 200px;
    max-width: 200px;
    margin: auto;
    padding: 20px;
  }

  .card {
    padding-right: 10px;
  }
  .remove-image {
    width: 200px;
    margin: 0;
    color: #fff;
    background: #cd4535;
    border: none;
    padding: 10px;
    border-radius: 4px;
    border-bottom: 4px solid #b02818;
    transition: all 0.2s ease;
    outline: none;
    text-transform: uppercase;
    font-weight: 700;
  }

  .remove-image:hover {
    background: #c13b2a;
    color: #ffffff;
    transition: all 0.2s ease;
    cursor: pointer;
  }

  .remove-image:active {
    border: 0;
    transition: all 0.2s ease;
  }
`;
