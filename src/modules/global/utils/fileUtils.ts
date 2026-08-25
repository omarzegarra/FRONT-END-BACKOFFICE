import { TYPE_MIME } from "@global/constants/enums";
import { FilesType } from "@ui/BoxDropzone/interfaces/dropzone.interface";

export const getAcceptedFileTypes = (filesType: FilesType) => {
  switch (filesType) {
    case "pdf":
      return { "application/pdf": [".pdf"] };
    case "xlsx":
      return { "application/vnd.ms-excel": [".xls", ".xlsx"] };
    case "pdf,docx":
      return {
        "application/pdf": [".pdf"],
        "application/msword": [".doc", ".docx"],
      };
		case "source-funds":
			return {
				"application/pdf": [".pdf"],
        "application/msword": [".doc", ".docx"],
				"image/jpeg": ['.jpeg', '.png']
			};
    case "public-funds-visual": 
      return {
        "application/pdf": [".pdf"],
        "application/msword": [".doc", ".docx"],
        "image/jpeg": [".jpeg", ".jpg", ".png"],
      };
    case "image": 
      return {
        "image/jpeg": [".jpeg", ".jpg", ".png", ".gif"],
      }
    default:
      return {
        "application/pdf": [".pdf"],
        "application/msword": [".doc", ".docx"],
        "application/vnd.ms-excel": [".xls", ".xlsx"],
      };
  }
};

export const getFileType = (filesType: FilesType) => {
  switch (filesType) {
    case "pdf":
      return "PDF"
    case "xlsx":
      return "XLSX"
    case "source-funds":
      return "PDF, DOCX, JPEG"
    case "docx":
      return "DOCX"
    case "public-funds-visual":
      return "PDF, DOCX, JPEG, PNG"
    case "image":
      return "JPEG, PNG, GIF"
    default:
      return "PDF, DOCX, XLSX"
  }
};

export const getTypeFilteByExtensios = (extension: TYPE_MIME) => {
  switch (extension) {
    case TYPE_MIME.PDF:
      return "application/pdf";
    case TYPE_MIME.JPG:
      return "image/jpeg";
    case TYPE_MIME.JPEG:  
      return "image/jpeg";
    case TYPE_MIME.PNG:
      return "image/png";
    case TYPE_MIME.WORD_DOC:
      return "application/msword";
    case TYPE_MIME.WORD_DOCX:
      return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    case TYPE_MIME.EXCEL_XLS:
      return "application/vnd.ms-excel";
    case TYPE_MIME.EXCEL_XLSX:
      return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
    case TYPE_MIME.TEXT:
      return "text/plain";
    case TYPE_MIME.HTML:
      return "text/html";
    default:
      return "";
  }
}