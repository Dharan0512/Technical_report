import React from 'react';
import DOMPurify from 'dompurify';

const RichTextComponent = ({richText}) => {
//   const richText = `
//     <p><strong style="background-color: rgba(102, 115, 130, 0.04); color: rgb(102, 115, 130);">Welcome <em><u>to</u></em> <em>Enrichment</em></strong><span style="background-color: rgba(102, 115, 130, 0.04); color: rgb(102, 115, 130);"><span class="ql-cursor">﻿</span></span></p>
//   `;

  const sanitizedHtml = DOMPurify.sanitize(richText);

  return (
    <span dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
  );
};

export default RichTextComponent;