import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFile, faFileCsv, faFileExcel, faFilePdf } from "@fortawesome/free-solid-svg-icons";
import { IconFileTypePng, IconFileZip } from '@tabler/icons-react';

export default function handleHeaderWidth(extension) {
      switch (extension) {
      case "pdf":
        return <FontAwesomeIcon icon={faFilePdf} size="md" color="#ff0000" />;
      case "xlsx":
        return <FontAwesomeIcon icon={faFileExcel} size="xl" color="#006400" />;
      case "csv":
        return <FontAwesomeIcon icon={faFileCsv} size="xl" color="#006400" />;
      case "png":
        return <IconFileTypePng />;
      case "zip":
        return <IconFileZip/>;
      default:
        return <FontAwesomeIcon icon={faFile} size="xl" color="#006400" />;
    }
}