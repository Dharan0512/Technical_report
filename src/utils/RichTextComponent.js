import React from 'react';
import DOMPurify from 'dompurify';

const RichTextComponent = ({richText}) => {

  const sanitizedHtml = DOMPurify.sanitize(richText);

  return (
    <span dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
  );
};

export default RichTextComponent;