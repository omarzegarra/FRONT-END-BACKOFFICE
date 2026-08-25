import { FilePreview } from '@ui/Atoms/FilePreview/FilePreview';
import { FileSelectionDropzone } from './FileSectionDropzone';
import { DropZoneComponent } from './DropzoneComponent';
import { FileListDropzone } from './FileListDropzone';
import { IAccountPatrimonyData } from 'modules/conciliations/interfaces/response/patrimony.interface';
import { useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';

interface ChildrenProps {
  files: File[];
  isPending: boolean;
  handleClose: () => void;
}
 
interface Props {
  onClose?: () => void;
  nextStep?: (files?: File[]) => void;
  onFileSelect?: (files: File[]) => void;
  maxFiles?: number;
  isPending?: boolean;
  typeFile?: "pdf";
  selectedElements?: number;
  hasSkipButton?: boolean;
  variant?: "default" | "primary";
  isHiddenHeader?: boolean;
  elements?: IAccountPatrimonyData[];
  children?: React.ReactNode | ((p: ChildrenProps) => React.ReactNode);
  defaultValue?: File[];
  simulateUpload?: boolean;
  isUploadDocument?: boolean;
  urlDocument?: string;
  label?: string;
}

export const SimpleDropzone = ({
  onFileSelect,
  isPending,
  maxFiles = 5,
  typeFile = "pdf",
  selectedElements,
  variant = "default",
  elements,
  defaultValue = [],
  isHiddenHeader = false,
  simulateUpload = true,
  isUploadDocument = false,
  urlDocument,
  label
}: Props) => {

	type LocalFileStatus = {
    progress: number;
    state: "pending" | "uploading" | "done" | "error";
    completed?: boolean;
  };

	const [files, setFiles] = useState<File[]>(defaultValue ?? []);
  
	const [fileStatuses, setFileStatuses] = useState<Record<string, LocalFileStatus>>({});
	const [previewFile, setPreviewFile] = useState<boolean>(false);
	const [filePdf, setFilePdf] = useState<File | null>(null);

	const fileKey = (f: File) => f.name;

	const addFiles = (incoming: File[]) => {
		const onlyPdf = typeFile === "pdf" ? incoming.filter(f => f.type === "application/pdf") : incoming;
		setFiles(prev => {
			const dedupe = new Map(prev.map(f => [fileKey(f), f]));
			onlyPdf.forEach(f => dedupe.set(fileKey(f), f));
			const list = Array.from(dedupe.values()).slice(0, maxFiles ?? 5);

			setFileStatuses(s => {
        const next = { ...s };
        list.forEach(f => {
          const k = fileKey(f);
          if (!next[k]) next[k] = { progress: simulateUpload ? 0 : 100, state: simulateUpload ? "uploading" : "done", completed: !simulateUpload };
        });
        return next;
			});

			if (simulateUpload) startFakeProgress(onlyPdf.map(fileKey));
			return list;
		});
	};

	const handleRemoveFile = (file: File) => {
    const k = fileKey(file);
    const updated = files.filter(f => fileKey(f) !== k);
    setFiles(updated);
    setFileStatuses(prev => {
      const { [k]: _, ...rest } = prev;
      return rest;
    });
    onFileSelect?.(updated);
  };

	const handleOpenPreviewFile = (file: File) => { setFilePdf(file); setPreviewFile(true); };
	const handleClosePreviewFile = () => { setPreviewFile(false); setFilePdf(null); };

	const startFakeProgress = (keys: string[]) => {
		const tid = setInterval(() => {
			setFileStatuses(prev => {
			  const next = { ...prev };
			  let allDone = true;
        keys.forEach(k => {
          const st = next[k];
          if (!st || st.state === "done") return;
          const p = Math.min(st.progress + 7, 100);
          next[k] = { progress: p, state: p === 100 ? "done" : "uploading", completed: p === 100 };
          if (p < 100) allDone = false;
        });
			  if (allDone) clearInterval(tid);
			  return next;
			});
		}, 80);
	};

	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		multiple: (maxFiles ?? 1) > 1,
		maxFiles: maxFiles ?? 5,
		accept: typeFile === "pdf" ? { "application/pdf": [".pdf"] } : undefined,
		onDrop: (accepted) => addFiles(accepted),
	});
  
  useEffect(() => {
    if (defaultValue && defaultValue.length > 0) {
      setFiles([...defaultValue]);

      setFileStatuses(() => {
        const next: Record<string, LocalFileStatus> = {};
        defaultValue.forEach(f => {
          next[fileKey(f)] = { progress: 100, state: "done", completed: true, }; // marcamos como cargados
        });
        return next;
      });
    }
  }, []);

  useEffect(() => {
    onFileSelect?.(files);
  }, [files, onFileSelect]);

	return (
    <>
      {previewFile && (
        <FilePreview open={previewFile} handleClose={handleClosePreviewFile} file={filePdf!} />
      )}

      {variant === "default" && !isHiddenHeader && (
        <>
          <div className="flex justify-between items-center">
          </div>
          <FileSelectionDropzone
            elements={elements}
            selectedElements={selectedElements}
            isUploadDocument={isUploadDocument}
            urlDocument={urlDocument}
            label={label}
          />
        </>
      )}

      <DropZoneComponent
        getRootProps={getRootProps}
        getInputProps={(extra?: any) => getInputProps({ ...extra, multiple: maxFiles > 1 })}
        isDragActive={isDragActive}
        typeFile={typeFile}
        maxFiles={maxFiles}
        variant={variant}
        elements={elements}
      />

      {files.length > 0 && (
        <div className="mt-4">
          <FileListDropzone
            files={files}
            fileStatuses={fileStatuses}
            isPending={!!isPending}
            handleOpenPreviewFile={handleOpenPreviewFile}
            handleRemoveFile={handleRemoveFile}
            typeFile={typeFile}
            simulateUpload={simulateUpload}
          />
        </div>
      )}

    </>
  );
};